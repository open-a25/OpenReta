import Foundation
import CoreLocation
import CoreMotion
import AVFoundation

/// Zeichnet einen Lauf per GPS auf, auch wenn das iPhone gesperrt ist.
/// Punkte: [Zeit ms, Breite, Länge, Höhe, Genauigkeit, Abschnitt]. Die Web-App rechnet daraus alles Weitere.
final class RunTracker: NSObject, CLLocationManagerDelegate {
    private let manager = CLLocationManager()
    private let altimeter = CMAltimeter()
    private let speech = AVSpeechSynthesizer()

    private(set) var points: [[Double]] = []
    private var active = false, paused = false, voice = true
    private var start: Double = 0, pausedMs: Double = 0, pausedAt: Double = 0, stoppedAt: Double = 0
    private var segment = 0
    private var source = "gps"
    private var baro: Double?
    private var distance: Double = 0
    private var lastAccuracy: Double = -1
    private var anchor: [Double]?
    private var nextKm = 1
    private var lastKmMoving: Double = 0
    private var lastSave: Double = 0
    /// Auto-Pause: Steht man länger als 10 Sekunden (keine 4 m Bewegung), zählt die Standzeit bis auf 3 Sekunden nicht als Laufzeit.
    private var autoMs: Double = 0
    private var goalSaid = false, halfSaid = false
    private var autoPause: Bool { words["auto"] as? Bool ?? false }
    private var goalKm: Double { (words["goalKm"] as? NSNumber)?.doubleValue ?? 0 }
    private var goalMin: Double { (words["goalMin"] as? NSNumber)?.doubleValue ?? 0 }

    var words: [String: Any] = [:]
    private func w(_ k: String, _ d: String) -> String { words[k] as? String ?? d }
    var onPermission: ((Bool) -> Void)?
    var onChange: (() -> Void)?

    override init() {
        super.init()
        manager.delegate = self
        manager.activityType = .fitness
        manager.desiredAccuracy = kCLLocationAccuracyBest
        manager.distanceFilter = kCLDistanceFilterNone
        manager.pausesLocationUpdatesAutomatically = false
        restore()
    }

    private static var now: Double { Date().timeIntervalSince1970 * 1000 }

    // MARK: - Berechtigung

    func requestPermission() {
        switch manager.authorizationStatus {
        case .authorizedWhenInUse, .authorizedAlways: onPermission?(true)
        case .denied, .restricted: onPermission?(false)
        default: manager.requestWhenInUseAuthorization()
        }
    }

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        switch manager.authorizationStatus {
        case .authorizedWhenInUse, .authorizedAlways: onPermission?(true)
        case .denied, .restricted: onPermission?(false)
        default: break
        }
    }

    // MARK: - Steuerung

    func begin(voice: Bool) {
        points = []
        active = true
        paused = false
        start = Self.now
        pausedMs = 0
        pausedAt = 0
        stoppedAt = 0
        segment = 0
        distance = 0
        anchor = nil
        nextKm = 1
        lastKmMoving = 0
        lastAccuracy = -1
        autoMs = 0
        goalSaid = false
        halfSaid = false
        self.voice = voice
        source = CMAltimeter.isRelativeAltitudeAvailable() ? "baro" : "gps"
        startSensors()
        save()
    }

    private func startSensors() {
        manager.allowsBackgroundLocationUpdates = true
        manager.showsBackgroundLocationIndicator = true
        manager.startUpdatingLocation()
        if source == "baro" {
            baro = nil
            altimeter.startRelativeAltitudeUpdates(to: .main) { [weak self] data, _ in
                guard let self, let data else { return }
                self.baro = data.relativeAltitude.doubleValue
            }
        }
        let session = AVAudioSession.sharedInstance()
        try? session.setCategory(.playback, mode: .voicePrompt, options: [.duckOthers, .mixWithOthers])
    }

    private func stopSensors() {
        manager.stopUpdatingLocation()
        manager.allowsBackgroundLocationUpdates = false
        altimeter.stopRelativeAltitudeUpdates()
    }

    func pause() {
        guard active, !paused else { return }
        paused = true
        pausedAt = Self.now
        save()
    }

    func resume() {
        guard active else { return }
        if paused {
            pausedMs += Self.now - pausedAt
            paused = false
            pausedAt = 0
            segment += 1
            anchor = nil
        }
        startSensors()
        save()
    }

    func setVoice(_ on: Bool) { voice = on }

    func stop() {
        if active && paused { pausedMs += Self.now - pausedAt; pausedAt = 0 }
        if active { active = false; paused = false; stoppedAt = Self.now }
        stopSensors()
        save()
    }

    func clear() {
        stopSensors()
        points = []
        active = false
        paused = false
        start = 0
        distance = 0
        try? FileManager.default.removeItem(at: Self.file)
    }

    // MARK: - Zustand für die Web-App

    func state(from: Int) -> [String: Any] {
        let slice = from < points.count ? Array(points[max(from, 0)...]) : []
        return [
            "active": active, "paused": paused, "start": start, "pausedMs": pausedMs, "pausedAt": pausedAt,
            "stoppedAt": stoppedAt, "src": source, "dist": distance, "acc": lastAccuracy, "voice": voice,
            "n": points.count, "running": active && !paused, "from": from,
            "pts": slice.map { p -> [Any] in [p[0], p[1], p[2], p[3].isNaN ? (NSNull() as Any) : (p[3] as Any), p[4], p[5]] }
        ]
    }

    // MARK: - Standort

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        for l in locations {
            lastAccuracy = l.horizontalAccuracy < 0 ? 99 : l.horizontalAccuracy
            guard active, !paused else { continue }
            let alt: Double = source == "baro" ? (baro ?? .nan) : (l.verticalAccuracy >= 0 ? l.altitude : .nan)
            let p = [l.timestamp.timeIntervalSince1970 * 1000, l.coordinate.latitude, l.coordinate.longitude, alt, lastAccuracy, Double(segment)]
            points.append(p)
            if lastAccuracy <= 30 {
                if let a = anchor, Int(a[5]) == segment {
                    let d = CLLocation(latitude: a[1], longitude: a[2]).distance(from: CLLocation(latitude: p[1], longitude: p[2]))
                    let dt = (p[0] - a[0]) / 1000
                    if d >= 4 {
                        if dt <= 0 || d / dt <= 12 { distance += d }
                        if autoPause && p[0] - a[0] > 10000 { autoMs += p[0] - a[0] - 3000 }
                        anchor = p
                    }
                } else {
                    anchor = p
                }
            }
        }
        checkKm()
        checkGoal()
        if Self.now - lastSave > 15000 { save() }
        onChange?()
    }

    private func moving() -> Double {
        guard start > 0 else { return 0 }
        let end = active ? Self.now : stoppedAt
        var still: Double = 0
        if autoPause, active, !paused, let a = anchor, Int(a[5]) == segment, Self.now - a[0] > 10000 { still = Self.now - a[0] - 3000 }
        return max(end - start - pausedMs - (paused ? Self.now - pausedAt : 0) - autoMs - still, 0)
    }

    /// Laufziel: Ansage bei Halbzeit und am Ziel (Strecke oder Zeit).
    private func checkGoal() {
        guard voice, active, !paused, !goalSaid else { return }
        let mv = moving()
        var part: Double = 0
        if goalKm > 0 { part = distance / (goalKm * 1000) } else if goalMin > 0 { part = mv / (goalMin * 60000) } else { return }
        if part >= 1 {
            goalSaid = true
            say("\(w("goal", "Ziel erreicht")). \(w("time", "Zeit")) \(spoken(mv)).")
        } else if part >= 0.5 && !halfSaid {
            halfSaid = true
            say(w("half", "Halbzeit"))
        }
    }

    private func say(_ text: String) {
        try? AVAudioSession.sharedInstance().setActive(true)
        let u = AVSpeechUtterance(string: text)
        u.voice = AVSpeechSynthesisVoice(language: w("lang", "de-DE").replacingOccurrences(of: "-u-nu-latn", with: ""))
        speech.speak(u)
    }

    private func checkKm() {
        guard distance >= Double(nextKm) * 1000 else { return }
        let mv = moving(), split = mv - lastKmMoving
        let km = nextKm
        lastKmMoving = mv
        nextKm += 1
        guard voice else { return }
        let text = "\(km) \(w("km", "Kilometer")). \(w("time", "Zeit")) \(spoken(mv)). \(w("last", "Letzter Kilometer")) \(spoken(split)). \(w("avg", "Durchschnitt")) \(spoken(mv / Double(km))) \(w("perkm", "pro Kilometer"))."
        try? AVAudioSession.sharedInstance().setActive(true)
        let u = AVSpeechUtterance(string: text)
        u.voice = AVSpeechSynthesisVoice(language: w("lang", "de-DE").replacingOccurrences(of: "-u-nu-latn", with: ""))
        speech.speak(u)
    }

    private func spoken(_ ms: Double) -> String {
        let s = Int(ms / 1000), h = s / 3600, m = (s % 3600) / 60, sec = s % 60
        var out = ""
        if h > 0 { out += "\(h) \(h == 1 ? w("h1", "Stunde") : w("h2", "Stunden")) " }
        out += "\(m) \(m == 1 ? w("m1", "Minute") : w("m2", "Minuten")) \(sec) \(sec == 1 ? w("s1", "Sekunde") : w("s2", "Sekunden"))"
        return out
    }

    // MARK: - Sichern, falls iOS die App beendet

    private static var file: URL {
        FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0].appendingPathComponent("run.json")
    }

    private func save() {
        lastSave = Self.now
        var s = state(from: 0)
        s["segment"] = segment
        s["nextKm"] = nextKm
        s["lastKmMoving"] = lastKmMoving
        s["autoMs"] = autoMs
        s["goalSaid"] = goalSaid
        s["halfSaid"] = halfSaid
        s["words"] = words
        try? FileManager.default.createDirectory(at: Self.file.deletingLastPathComponent(), withIntermediateDirectories: true)
        if let data = try? JSONSerialization.data(withJSONObject: s) { try? data.write(to: Self.file, options: .atomic) }
    }

    private func restore() {
        guard let data = try? Data(contentsOf: Self.file),
              let o = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { return }
        func n(_ k: String) -> Double { (o[k] as? NSNumber)?.doubleValue ?? 0 }
        start = n("start"); pausedMs = n("pausedMs"); stoppedAt = n("stoppedAt"); distance = n("dist")
        source = o["src"] as? String ?? "gps"
        voice = o["voice"] as? Bool ?? true
        segment = Int(n("segment")); nextKm = max(Int(n("nextKm")), 1); lastKmMoving = n("lastKmMoving")
        autoMs = n("autoMs"); goalSaid = o["goalSaid"] as? Bool ?? false; halfSaid = o["halfSaid"] as? Bool ?? false
        words = o["words"] as? [String: Any] ?? [:]
        points = (o["pts"] as? [[Any]] ?? []).map { q in
            q.enumerated().map { (i: Int, v: Any) -> Double in (v as? NSNumber)?.doubleValue ?? (i == 3 ? Double.nan : 0) }
        }
        if o["active"] as? Bool == true {
            // Die App wurde unterbrochen: pausiert weiterführen, man kann fortsetzen oder beenden.
            active = true
            paused = true
            pausedAt = (o["paused"] as? Bool == true) ? n("pausedAt") : (points.last?[0] ?? start)
            segment += 1
        }
    }
}
