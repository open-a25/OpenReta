import SwiftUI
import WebKit
import UserNotifications
import UniformTypeIdentifiers
import AudioToolbox

/// Verbindet die Web-App mit dem iPhone: Erinnerungen, Vibration, Dateien, Netzwerk, Fotos, Kamera und Health.
/// Die Web-App spricht dieselbe Schnittstelle wie in der Android-Version (window.AndroidApp).
final class NativeBridge: NSObject, ObservableObject, WKScriptMessageHandler, WKUIDelegate, WKNavigationDelegate, UIDocumentPickerDelegate {
    static let backgroundColor = UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 0.047, green: 0.051, blue: 0.094, alpha: 1)
            : UIColor(red: 0.933, green: 0.941, blue: 0.984, alpha: 1)
    }

    private weak var webView: WKWebView?
    private let health = HealthKitBridge()
    private let run = RunTracker()
    private var runPushed = 0
    private enum PickerMode { case save, open, link }
    private var pendingBackup: String?
    private var pickerMode: PickerMode = .save

    // MARK: - Web-Ansicht

    func makeWebView() -> WKWebView {
        if let existing = webView { return existing }
        run.onPermission = { [weak self] ok in self?.evaluate("window.__runPerm && window.__runPerm(\(ok))") }
        run.onChange = { [weak self] in self?.pushRun(from: nil) }
        let config = WKWebViewConfiguration()
        let controller = WKUserContentController()
        controller.add(WeakScriptHandler(self), name: "reta")
        controller.addUserScript(WKUserScript(source: shimSource(), injectionTime: .atDocumentStart, forMainFrameOnly: true))
        config.userContentController = controller
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.websiteDataStore = .default()

        let view = WKWebView(frame: .zero, configuration: config)
        view.uiDelegate = self
        view.navigationDelegate = self
        view.isOpaque = false
        view.backgroundColor = Self.backgroundColor
        view.scrollView.backgroundColor = Self.backgroundColor
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.bounces = false
        view.allowsBackForwardNavigationGestures = false
        if #available(iOS 16.4, *) { view.isInspectable = true }
        if let url = Bundle.main.url(forResource: "index", withExtension: "html") {
            view.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        }
        webView = view
        return view
    }

    /// Stellt window.AndroidApp bereit, bevor die Web-App startet.
    private func shimSource() -> String {
        let status = jsonString(health.status())
        let runState = jsonString(run.state(from: 0))
        let backup = jsonString(backupStatus())
        runPushed = run.points.count
        return """
        (function () {
          var post = function (m, a) { window.webkit.messageHandlers.reta.postMessage({m: m, a: a}); };
          var health = \(status);
          var waits = {}, seq = 0;
          window.__setHealth = function (s) { health = s; };
          window.__photo = function (k, b64) { var r = waits[k]; if (r) { delete waits[k]; r(b64); } };
          var run = \(runState);
          var backup = \(backup);
          window.__setBackup = function (b) { backup = b; };
          window.__runPush = function (s) {
            var pts = run.pts;
            if (s.from === 0) pts = []; else if (s.from > pts.length) { post('runPoll', [pts.length]); return; }
            pts = pts.slice(0, s.from).concat(s.pts || []);
            run = s; run.pts = pts;
          };
          window.AndroidApp = {
            platform: 'ios',
            isApp: function () { return true; },
            schedule: function (id, at, t, x) { post('schedule', [id, at, t, x]); },
            cancel: function (id) { post('cancel', [id]); },
            vibrate: function (ms) { post('vibrate', [ms]); },
            requestNotifications: function () { post('requestNotifications', []); },
            openUrl: function (u) { post('openUrl', [u]); },
            saveFile: function (n, m, c) { post('saveFile', [n, m, c]); },
            openFile: function () { post('openFile', []); },
            http: function (id, method, url, h, b) { post('http', [id, method, url, h, b]); },
            healthStatus: function () { return JSON.stringify(health); },
            healthRequest: function () { post('healthRequest', []); },
            healthOpenSettings: function () { post('healthOpenSettings', []); },
            healthWrite: function (id, json) { post('healthWrite', [id, json]); },
            healthDelete: function (id, t, r) { post('healthDelete', [id, t, r]); },
            healthRead: function (id, since) { post('healthRead', [id, since]); },
            photoSave: function (id, b64) { post('photoSave', [id, b64]); return true; },
            photoLoadAsync: function (id) { return new Promise(function (res) { var k = ++seq; waits[k] = res; post('photoLoad', [k, id]); }); },
            photoDelete: function (id) { post('photoDelete', [id]); },
            backupStatus: function () { return JSON.stringify(backup); },
            backupLink: function (n, j) { post('backupLink', [n, j]); },
            backupWrite: function (j) { post('backupWrite', [j]); },
            backupRead: function () { post('backupRead', []); },
            backupUnlink: function () { backup = {linked: false, name: ''}; post('backupUnlink', []); },
            saveBase64: function (n, m, b) { post('saveBase64', [n, m, b]); },
            clipReadAsync: function () { return new Promise(function (res) { var k = ++seq; waits[k] = res; post('clipRead', [k]); }); },
            clipWrite: function (t) { post('clipWrite', [t]); },
            runPermission: function () { post('runPermission', []); return 'asking'; },
            runStart: function (cfg) { run = {active: true, paused: false, start: Date.now(), pausedMs: 0, pts: [], n: 0, acc: -1, src: 'gps'}; post('runStart', [cfg]); return true; },
            runPause: function () { run.paused = true; run.pausedAt = Date.now(); post('runPause', []); },
            runResume: function () { post('runResume', []); },
            runStop: function () { post('runStop', []); },
            runClear: function () { run = {active: false, pts: [], n: 0}; post('runClear', []); },
            runVoice: function (on) { post('runVoice', [on]); },
            runState: function (from) {
              post('runPoll', [run.pts.length]);
              var o = {}; for (var k in run) o[k] = run[k];
              o.pts = run.pts.slice(from || 0); o.n = run.pts.length;
              return JSON.stringify(o);
            }
          };
        })();
        """
    }

    /// Schickt neue Laufpunkte an die Web-App. Im Hintergrund schläft die Web-App, dann holt sie beim nächsten Abruf nach.
    private func pushRun(from: Int?) {
        let start = min(from ?? runPushed, run.points.count)
        runPushed = run.points.count
        evaluate("window.__runPush && window.__runPush(\(jsonString(run.state(from: start))))")
    }

    func evaluate(_ js: String) {
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    // MARK: - Nachrichten aus der Web-App

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any], let method = body["m"] as? String else { return }
        let a = body["a"] as? [Any] ?? []
        func str(_ i: Int) -> String { i < a.count ? (a[i] as? String ?? "\(a[i])") : "" }
        func num(_ i: Int) -> Double { i < a.count ? ((a[i] as? NSNumber)?.doubleValue ?? Double(str(i)) ?? 0) : 0 }

        switch method {
        case "schedule": schedule(id: Int(num(0)), at: num(1), title: str(2), text: str(3))
        case "cancel": cancel(id: Int(num(0)))
        case "vibrate": vibrate(ms: num(0))
        case "requestNotifications": requestNotifications()
        case "openUrl": if let url = URL(string: str(0)) { UIApplication.shared.open(url) }
        case "saveFile": saveFile(name: str(0), content: str(2))
        case "openFile": openFile()
        case "http": http(id: Int(num(0)), method: str(1), url: str(2), headers: str(3), body: str(4))
        case "healthRequest":
            health.request { [weak self] in self?.pushHealthStatus() }
        case "healthOpenSettings":
            if let url = URL(string: "x-apple-health://") {
                UIApplication.shared.open(url) { opened in
                    if !opened, let settings = URL(string: UIApplication.openSettingsURLString) {
                        UIApplication.shared.open(settings)
                    }
                }
            }
        case "healthWrite":
            let id = Int(num(0))
            health.write(json: str(1)) { [weak self] ok, msg in self?.healthDone(id, ok, msg) }
        case "healthDelete":
            let id = Int(num(0))
            health.delete(type: str(1), id: str(2)) { [weak self] ok, msg in self?.healthDone(id, ok, msg) }
        case "healthRead":
            let id = Int(num(0))
            health.read(since: num(1)) { [weak self] ok, msg in self?.healthDone(id, ok, msg) }
        case "photoSave": _ = PhotoStore.save(id: str(0), base64: str(1))
        case "photoLoad":
            let key = Int(num(0))
            let b64 = PhotoStore.load(id: str(1))
            evaluate("window.__photo && window.__photo(\(key), \(b64.map { jsString($0) } ?? "null"))")
        case "photoDelete": PhotoStore.delete(id: str(0))
        case "backupLink": backupLink(name: str(0), json: str(1))
        case "backupWrite": backupWrite(json: str(0))
        case "backupRead": backupRead()
        case "backupUnlink": UserDefaults.standard.removeObject(forKey: "backupBookmark"); UserDefaults.standard.removeObject(forKey: "backupName")
        case "saveBase64": saveBase64(name: str(0), b64: str(2))
        case "clipRead":
            let key = Int(num(0))
            let text = UIPasteboard.general.string ?? ""
            evaluate("window.__photo && window.__photo(\(key), \(jsString(text)))")
        case "clipWrite": UIPasteboard.general.string = str(0)
        case "runPermission": run.requestPermission()
        case "runStart":
            let cfg = (try? JSONSerialization.jsonObject(with: Data(str(0).utf8))) as? [String: Any]
            run.words = cfg ?? [:]
            run.begin(voice: cfg?["voice"] as? Bool ?? true)
            pushRun(from: 0)
        case "runPause": run.pause(); pushRun(from: nil)
        case "runResume": run.resume(); pushRun(from: nil)
        case "runStop": run.stop(); pushRun(from: nil)
        case "runClear": run.clear(); runPushed = 0
        case "runVoice": run.setVoice(str(0) == "true" || str(0) == "1")
        case "runPoll": pushRun(from: Int(num(0)))
        default: break
        }
    }

    private func healthDone(_ id: Int, _ ok: Bool, _ message: String) {
        evaluate("window.__healthDone && window.__healthDone(\(id), \(ok), \(jsString(message)))")
    }

    private func pushHealthStatus() {
        let status = jsonString(health.status())
        evaluate("window.__setHealth && window.__setHealth(\(status)); window.__healthStatus && window.__healthStatus(\(status))")
    }

    // MARK: - Erinnerungen und Vibration

    private func requestNotifications() {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { _, _ in }
    }

    private func schedule(id: Int, at: Double, title: String, text: String) {
        let center = UNUserNotificationCenter.current()
        let identifier = "reta-\(id)"
        center.removePendingNotificationRequests(withIdentifiers: [identifier])
        let seconds = at / 1000 - Date().timeIntervalSince1970
        guard seconds > 1 else { return }
        let content = UNMutableNotificationContent()
        content.title = title
        content.body = text
        content.sound = .default
        let trigger = UNTimeIntervalNotificationTrigger(timeInterval: seconds, repeats: false)
        center.add(UNNotificationRequest(identifier: identifier, content: content, trigger: trigger))
    }

    private func cancel(id: Int) {
        UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: ["reta-\(id)"])
    }

    private func vibrate(ms: Double) {
        DispatchQueue.main.async {
            if ms >= 150 {
                AudioServicesPlaySystemSound(kSystemSoundID_Vibrate)
            } else {
                UIImpactFeedbackGenerator(style: ms >= 50 ? .medium : .light).impactOccurred()
            }
        }
    }

    // MARK: - Dateien sichern und laden

    private func topController() -> UIViewController? {
        var top = webView?.window?.rootViewController
        while let presented = top?.presentedViewController { top = presented }
        return top
    }

    private func saveFile(name: String, content: String) {
        let safeName = name.replacingOccurrences(of: "/", with: "-")
        let url = FileManager.default.temporaryDirectory.appendingPathComponent(safeName.isEmpty ? "OpenReta.json" : safeName)
        do {
            try content.write(to: url, atomically: true, encoding: .utf8)
        } catch {
            evaluate("window.__onSaved && window.__onSaved(false)")
            return
        }
        DispatchQueue.main.async { [weak self] in
            guard let self else { return }
            let picker = UIDocumentPickerViewController(forExporting: [url], asCopy: true)
            picker.delegate = self
            self.pickerMode = .save
            self.topController()?.present(picker, animated: true)
        }
    }

    // MARK: - Cloud-Sicherung (iCloud Drive oder anderer Ort aus der Dateien-App)

    private func backupStatus() -> [String: Any] {
        let name = UserDefaults.standard.string(forKey: "backupName") ?? ""
        return ["linked": UserDefaults.standard.data(forKey: "backupBookmark") != nil, "name": name]
    }

    private func backupURL() -> URL? {
        guard let data = UserDefaults.standard.data(forKey: "backupBookmark") else { return nil }
        var stale = false
        guard let url = try? URL(resolvingBookmarkData: data, options: [], relativeTo: nil, bookmarkDataIsStale: &stale) else { return nil }
        if stale, let fresh = try? url.bookmarkData(options: [], includingResourceValuesForKeys: nil, relativeTo: nil) {
            UserDefaults.standard.set(fresh, forKey: "backupBookmark")
        }
        return url
    }

    private func write(_ json: String, to url: URL) -> Bool {
        let access = url.startAccessingSecurityScopedResource()
        defer { if access { url.stopAccessingSecurityScopedResource() } }
        var ok = false
        var coordError: NSError?
        NSFileCoordinator().coordinate(writingItemAt: url, options: .forReplacing, error: &coordError) { target in
            ok = (try? json.write(to: target, atomically: true, encoding: .utf8)) != nil
        }
        return ok && coordError == nil
    }

    private func backupLink(name: String, json: String) {
        let safe = name.replacingOccurrences(of: "/", with: "-")
        let url = FileManager.default.temporaryDirectory.appendingPathComponent(safe.isEmpty ? "OpenReta-Sicherung.json" : safe)
        guard (try? json.write(to: url, atomically: true, encoding: .utf8)) != nil else {
            evaluate("window.__backupLinked && window.__backupLinked(false, '')")
            return
        }
        pendingBackup = json
        DispatchQueue.main.async { [weak self] in
            guard let self else { return }
            let picker = UIDocumentPickerViewController(forExporting: [url], asCopy: false)
            picker.delegate = self
            self.pickerMode = .link
            self.topController()?.present(picker, animated: true)
        }
    }

    private func backupWrite(json: String) {
        DispatchQueue.global(qos: .utility).async { [weak self] in
            guard let self else { return }
            let ok = self.backupURL().map { self.write(json, to: $0) } ?? false
            self.evaluate("window.__backupDone && window.__backupDone(\(ok))")
        }
    }

    private func backupRead() {
        DispatchQueue.global(qos: .utility).async { [weak self] in
            guard let self else { return }
            var text: String?
            if let url = self.backupURL() {
                let access = url.startAccessingSecurityScopedResource()
                defer { if access { url.stopAccessingSecurityScopedResource() } }
                var err: NSError?
                NSFileCoordinator().coordinate(readingItemAt: url, options: [], error: &err) { target in
                    text = try? String(contentsOf: target, encoding: .utf8)
                }
            }
            self.evaluate("window.__onFile && window.__onFile(\(text.map { self.jsString($0) } ?? "null"))")
        }
    }

    private func saveBase64(name: String, b64: String) {
        let safe = name.replacingOccurrences(of: "/", with: "-")
        let url = FileManager.default.temporaryDirectory.appendingPathComponent(safe.isEmpty ? "OpenReta.pdf" : safe)
        guard let data = Data(base64Encoded: b64, options: .ignoreUnknownCharacters), (try? data.write(to: url)) != nil else {
            evaluate("window.__onSaved && window.__onSaved(false)")
            return
        }
        DispatchQueue.main.async { [weak self] in
            guard let self, let top = self.topController() else { return }
            // Teilen-Menü: per Mail an den Arzt, in Dateien sichern, drucken
            let sheet = UIActivityViewController(activityItems: [url], applicationActivities: nil)
            sheet.completionWithItemsHandler = { [weak self] _, done, _, _ in self?.evaluate("window.__onSaved && window.__onSaved(\(done))") }
            sheet.popoverPresentationController?.sourceView = top.view
            top.present(sheet, animated: true)
        }
    }

    private func openFile() {
        DispatchQueue.main.async { [weak self] in
            guard let self else { return }
            let picker = UIDocumentPickerViewController(forOpeningContentTypes: [.json, .plainText, .data], asCopy: true)
            picker.delegate = self
            picker.allowsMultipleSelection = false
            self.pickerMode = .open
            self.topController()?.present(picker, animated: true)
        }
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        switch pickerMode {
        case .save:
            evaluate("window.__onSaved && window.__onSaved(true)")
        case .link:
            guard let url = urls.first else {
                evaluate("window.__backupLinked && window.__backupLinked(false, '')")
                return
            }
            let access = url.startAccessingSecurityScopedResource()
            defer { if access { url.stopAccessingSecurityScopedResource() } }
            if let bm = try? url.bookmarkData(options: [], includingResourceValuesForKeys: nil, relativeTo: nil) {
                let place = url.path.contains("Mobile Documents") ? "iCloud Drive" : "Dateien"
                let name = "\(place): \(url.lastPathComponent)"
                UserDefaults.standard.set(bm, forKey: "backupBookmark")
                UserDefaults.standard.set(name, forKey: "backupName")
                evaluate("window.__setBackup && window.__setBackup({linked: true, name: \(jsString(name))}); window.__backupLinked && window.__backupLinked(true, \(jsString(name)))")
            } else {
                evaluate("window.__backupLinked && window.__backupLinked(false, '')")
            }
            pendingBackup = nil
        case .open:
            guard let url = urls.first else {
                evaluate("window.__onFile && window.__onFile(null)")
                return
            }
            let access = url.startAccessingSecurityScopedResource()
            defer { if access { url.stopAccessingSecurityScopedResource() } }
            let text = try? String(contentsOf: url, encoding: .utf8)
            evaluate("window.__onFile && window.__onFile(\(text.map { jsString($0) } ?? "null"))")
        }
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        switch pickerMode {
        case .save: evaluate("window.__onSaved && window.__onSaved(false)")
        case .open: evaluate("window.__onFile && window.__onFile(null)")
        case .link: evaluate("window.__backupLinked && window.__backupLinked(false, '')")
        }
    }

    // MARK: - Netzwerk (ohne Browser-Grenzen)

    private func http(id: Int, method: String, url: String, headers: String, body: String) {
        guard let target = URL(string: url) else {
            evaluate("window.__http && window.__http(\(id), 0, \(jsString("Ungültige Adresse")))")
            return
        }
        var request = URLRequest(url: target, timeoutInterval: 90)
        request.httpMethod = method.isEmpty ? "GET" : method
        if let data = headers.data(using: .utf8), let dict = try? JSONSerialization.jsonObject(with: data) as? [String: Any] {
            for (key, value) in dict { request.setValue("\(value)", forHTTPHeaderField: key) }
        }
        request.setValue("OpenReta/1.5 (iPhone; privat)", forHTTPHeaderField: "User-Agent")
        if !body.isEmpty { request.httpBody = body.data(using: .utf8) }
        URLSession.shared.dataTask(with: request) { [weak self] data, response, error in
            guard let self else { return }
            let status = (response as? HTTPURLResponse)?.statusCode ?? 0
            let text = error.map { $0.localizedDescription } ?? String(data: data ?? Data(), encoding: .utf8) ?? ""
            self.evaluate("window.__http && window.__http(\(id), \(status), \(self.jsString(text)))")
        }.resume()
    }

    // MARK: - Kamera und Links

    func webView(_ webView: WKWebView,
                 requestMediaCapturePermissionFor origin: WKSecurityOrigin,
                 initiatedByFrame frame: WKFrameInfo,
                 type: WKMediaCaptureType,
                 decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        decisionHandler(type == .microphone ? .deny : .grant)
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if let url = navigationAction.request.url, url.scheme == "http" || url.scheme == "https" {
            UIApplication.shared.open(url)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    // MARK: - Hilfen

    func jsString(_ s: String) -> String {
        guard let data = try? JSONSerialization.data(withJSONObject: [s]), var text = String(data: data, encoding: .utf8) else { return "\"\"" }
        text.removeFirst()
        text.removeLast()
        return text
    }

    private func jsonString(_ object: [String: Any]) -> String {
        guard let data = try? JSONSerialization.data(withJSONObject: object), let text = String(data: data, encoding: .utf8) else { return "{}" }
        return text
    }
}

/// Verhindert einen Speicherkreis zwischen WKUserContentController und der Brücke.
final class WeakScriptHandler: NSObject, WKScriptMessageHandler {
    weak var target: WKScriptMessageHandler?

    init(_ target: WKScriptMessageHandler) {
        self.target = target
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        target?.userContentController(userContentController, didReceive: message)
    }
}

/// Fortschrittsfotos liegen im App-Ordner, nicht in der Mediathek.
enum PhotoStore {
    private static var folder: URL {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0].appendingPathComponent("photos", isDirectory: true)
        try? FileManager.default.createDirectory(at: base, withIntermediateDirectories: true)
        return base
    }

    private static func file(_ id: String) -> URL? {
        guard !id.isEmpty, id.count <= 64, id.allSatisfy({ $0.isLetter || $0.isNumber || $0 == "_" || $0 == "-" }) else { return nil }
        return folder.appendingPathComponent(id + ".jpg")
    }

    @discardableResult
    static func save(id: String, base64: String) -> Bool {
        guard let url = file(id), let data = Data(base64Encoded: base64, options: .ignoreUnknownCharacters) else { return false }
        return (try? data.write(to: url, options: .atomic)) != nil
    }

    static func load(id: String) -> String? {
        guard let url = file(id), let data = try? Data(contentsOf: url) else { return nil }
        return data.base64EncodedString()
    }

    static func delete(id: String) {
        guard let url = file(id) else { return }
        try? FileManager.default.removeItem(at: url)
    }
}
