import Foundation
import HealthKit

/// Apple Health: schreibt Gewicht, Körperfett, Mahlzeiten, Krafttrainings und Läufe
/// und liest Gewicht und Körperfett (z. B. von der App einer Körperfett-Waage).
/// Die Datensätze tragen eine Sync-ID, so werden Änderungen ersetzt statt doppelt gespeichert.
final class HealthKitBridge {
    private let store = HKHealthStore()
    private let weight = HKQuantityType(.bodyMass)
    private let bodyFat = HKQuantityType(.bodyFatPercentage)
    private let energy = HKQuantityType(.dietaryEnergyConsumed)
    private let protein = HKQuantityType(.dietaryProtein)
    private let carbs = HKQuantityType(.dietaryCarbohydrates)
    private let fatTotal = HKQuantityType(.dietaryFatTotal)
    private let distance = HKQuantityType(.distanceWalkingRunning)
    private let activeEnergy = HKQuantityType(.activeEnergyBurned)
    private let steps = HKQuantityType(.stepCount)
    private let waist = HKQuantityType(.waistCircumference)
    private let height = HKQuantityType(.height)
    private let cycling = HKQuantityType(.distanceCycling)
    /// Neuer Schlüssel: Wer die alte Version verbunden hatte, wird einmal nach den neuen Lesefreigaben gefragt.
    private let requestedKey = "healthKitRequested2"
    private let stepsKey = "healthKitStepsRequested2"

    var available: Bool { HKHealthStore.isHealthDataAvailable() }

    private var shareTypes: Set<HKSampleType> {
        [weight, bodyFat, energy, protein, carbs, fatTotal, distance, activeEnergy, HKObjectType.workoutType()]
    }

    private var readTypes: Set<HKObjectType> {
        [weight, bodyFat, steps, waist, height, activeEnergy, distance, cycling, HKObjectType.workoutType(), energy, protein, carbs, fatTotal]
    }

    private func allowed(_ type: HKObjectType) -> Bool {
        store.authorizationStatus(for: type) == .sharingAuthorized
    }

    /// Gleiches Format wie in der Android-Version. Ob Lesen erlaubt ist, verrät iOS nicht,
    /// deshalb gilt es als erlaubt, sobald die Abfrage einmal gezeigt wurde.
    func status() -> [String: Any] {
        var granted: [String] = []
        if available {
            if allowed(weight) { granted.append("WRITE_WEIGHT") }
            if allowed(bodyFat) { granted.append("WRITE_BODY_FAT") }
            if allowed(energy) { granted.append("WRITE_NUTRITION") }
            if allowed(HKObjectType.workoutType()) { granted.append("WRITE_EXERCISE") }
            if allowed(distance) { granted.append("WRITE_DISTANCE") }
            if allowed(activeEnergy) { granted.append("WRITE_ACTIVE_CALORIES_BURNED") }
            if UserDefaults.standard.bool(forKey: requestedKey) {
                granted.append("READ_WEIGHT")
                granted.append("READ_BODY_FAT")
                granted.append("READ_WORKOUTS")
                granted.append("READ_NUTRITION")
            }
            if UserDefaults.standard.bool(forKey: stepsKey) { granted.append("READ_STEPS") }
        }
        return ["available": available, "granted": granted, "sdk": 0]
    }

    func request(completion: @escaping () -> Void) {
        guard available else {
            completion()
            return
        }
        store.requestAuthorization(toShare: shareTypes, read: readTypes) { [weak self] success, _ in
            if success, let self {
                UserDefaults.standard.set(true, forKey: self.requestedKey)
                UserDefaults.standard.set(true, forKey: self.stepsKey)
            }
            DispatchQueue.main.async { completion() }
        }
    }

    // MARK: - Schreiben

    private func metadata(_ syncID: String) -> [String: Any] {
        [
            HKMetadataKeySyncIdentifier: syncID,
            HKMetadataKeySyncVersion: NSNumber(value: Int64(Date().timeIntervalSince1970 * 1000)),
            HKMetadataKeyWasUserEntered: true
        ]
    }

    func write(json: String, completion: @escaping (Bool, String) -> Void) {
        guard available,
              let data = json.data(using: .utf8),
              let object = try? JSONSerialization.jsonObject(with: data) else {
            completion(false, "Health nicht verfügbar")
            return
        }
        let entries: [[String: Any]]
        if let list = object as? [[String: Any]] {
            entries = list
        } else if let single = object as? [String: Any] {
            entries = [single]
        } else {
            entries = []
        }
        Task {
            var count = 0
            var lastError: String?
            for entry in entries {
                do {
                    count += try await save(entry)
                } catch {
                    lastError = error.localizedDescription
                }
            }
            completion(lastError == nil || count > 0, lastError ?? String(count))
        }
    }

    private func save(_ e: [String: Any]) async throws -> Int {
        let type = e["type"] as? String ?? ""
        let id = e["id"] as? String ?? UUID().uuidString
        func number(_ key: String) -> Double? { (e[key] as? NSNumber)?.doubleValue }
        let start = Date(timeIntervalSince1970: (number("t") ?? Date().timeIntervalSince1970 * 1000) / 1000)

        switch type {
        case "weight":
            var objects: [HKObject] = []
            if let kg = number("kg"), allowed(weight) {
                objects.append(HKQuantitySample(type: weight, quantity: HKQuantity(unit: .gramUnit(with: .kilo), doubleValue: kg),
                                                start: start, end: start, metadata: metadata("reta-w-\(id)")))
            }
            if let bf = number("bf"), allowed(bodyFat) {
                objects.append(HKQuantitySample(type: bodyFat, quantity: HKQuantity(unit: .percent(), doubleValue: bf / 100),
                                                start: start, end: start, metadata: metadata("reta-bf-\(id)")))
            }
            guard !objects.isEmpty else { return 0 }
            try await store.save(objects)
            return objects.count

        case "food":
            guard allowed(energy) else { return 0 }
            let end = start.addingTimeInterval(60)
            var samples: Set<HKSample> = [
                HKQuantitySample(type: energy, quantity: HKQuantity(unit: .kilocalorie(), doubleValue: number("kcal") ?? 0),
                                 start: start, end: end, metadata: metadata("reta-ne-\(id)"))
            ]
            let macros: [(HKQuantityType, String, String)] = [(protein, "p", "np"), (carbs, "c", "nc"), (fatTotal, "f", "nf")]
            for (macroType, key, tag) in macros where allowed(macroType) {
                samples.insert(HKQuantitySample(type: macroType, quantity: HKQuantity(unit: .gram(), doubleValue: number(key) ?? 0),
                                                start: start, end: end, metadata: metadata("reta-\(tag)-\(id)")))
            }
            var meta = metadata("reta-n-\(id)")
            if let name = e["name"] as? String, !name.isEmpty { meta[HKMetadataKeyFoodType] = name }
            let meal = HKCorrelation(type: HKCorrelationType(.food), start: start, end: end, objects: samples, metadata: meta)
            try await store.save([meal])
            return 1

        case "workout", "run":
            guard allowed(HKObjectType.workoutType()) else { return 0 }
            let end = Date(timeIntervalSince1970: max(number("end") ?? 0, start.timeIntervalSince1970 * 1000 + 60_000) / 1000)
            let configuration = HKWorkoutConfiguration()
            let sport = e["sport"] as? String ?? ""
            configuration.activityType = type == "run" ? .running : sport == "other" ? .other : .traditionalStrengthTraining
            configuration.locationType = type == "run" && sport != "treadmill" ? .outdoor : .indoor
            let builder = HKWorkoutBuilder(healthStore: store, configuration: configuration, device: .local())
            try await builder.beginCollection(at: start)
            if type == "run", let km = number("km"), km > 0, allowed(distance) {
                let sample = HKQuantitySample(type: distance, quantity: HKQuantity(unit: .meter(), doubleValue: km * 1000),
                                              start: start, end: end, metadata: metadata("reta-d-\(id)"))
                try await builder.addSamples([sample])
            }
            if let kcal = number("kcal"), kcal > 0, allowed(activeEnergy) {
                let sample = HKQuantitySample(type: activeEnergy, quantity: HKQuantity(unit: .kilocalorie(), doubleValue: kcal),
                                              start: start, end: end, metadata: metadata("reta-k-\(id)"))
                try await builder.addSamples([sample])
            }
            try await builder.addMetadata(metadata("reta-x-\(id)"))
            try await builder.endCollection(at: end)
            _ = try await builder.finishWorkout()
            return 1

        default:
            return 0
        }
    }

    // MARK: - Löschen

    func delete(type: String, id: String, completion: @escaping (Bool, String) -> Void) {
        guard available else {
            completion(false, "Health nicht verfügbar")
            return
        }
        let targets: [(HKObjectType, String)]
        switch type {
        case "weight":
            targets = [(weight, "reta-w-"), (bodyFat, "reta-bf-")]
        case "food":
            targets = [(HKCorrelationType(.food), "reta-n-"), (energy, "reta-ne-"), (protein, "reta-np-"), (carbs, "reta-nc-"), (fatTotal, "reta-nf-")]
        default:
            targets = [(HKObjectType.workoutType(), "reta-x-"), (distance, "reta-d-"), (activeEnergy, "reta-k-")]
        }
        Task {
            for (objectType, prefix) in targets {
                let predicate = HKQuery.predicateForObjects(withMetadataKey: HKMetadataKeySyncIdentifier, allowedValues: [prefix + id])
                _ = try? await store.deleteObjects(of: objectType, predicate: predicate)
            }
            completion(true, "")
        }
    }

    // MARK: - Lesen

    private func fetch(_ type: HKQuantityType, unit: HKUnit, key: String, factor: Double, since: Date,
                       completion: @escaping ([[String: Any]]) -> Void) {
        let predicate = HKQuery.predicateForSamples(withStart: since, end: nil)
        let sort = [NSSortDescriptor(key: HKSampleSortIdentifierStartDate, ascending: true)]
        let query = HKSampleQuery(sampleType: type, predicate: predicate, limit: HKObjectQueryNoLimit, sortDescriptors: sort) { _, samples, _ in
            let list: [[String: Any]] = (samples as? [HKQuantitySample] ?? []).map { sample in
                [
                    "id": sample.uuid.uuidString,
                    "pkg": sample.sourceRevision.source.bundleIdentifier,
                    "t": sample.startDate.timeIntervalSince1970 * 1000,
                    key: sample.quantity.doubleValue(for: unit) * factor
                ]
            }
            completion(list)
        }
        store.execute(query)
    }

    /// Schritte je Kalendertag. Die Statistik-Abfrage bereinigt doppelte Quellen (iPhone und Watch) selbst.
    private func fetchSteps(since: Date, completion: @escaping ([[String: Any]]) -> Void) {
        guard UserDefaults.standard.bool(forKey: stepsKey) else {
            completion([])
            return
        }
        let cal = Calendar.current
        let start = cal.startOfDay(for: max(since, Date().addingTimeInterval(-30 * 86400)))
        let predicate = HKQuery.predicateForSamples(withStart: start, end: nil)
        let query = HKStatisticsCollectionQuery(quantityType: steps, quantitySamplePredicate: predicate, options: .cumulativeSum,
                                                anchorDate: start, intervalComponents: DateComponents(day: 1))
        query.initialResultsHandler = { _, results, _ in
            var list: [[String: Any]] = []
            results?.enumerateStatistics(from: start, to: Date()) { stats, _ in
                let n = stats.sumQuantity()?.doubleValue(for: .count()) ?? 0
                list.append(["t": stats.startDate.timeIntervalSince1970 * 1000, "n": n])
            }
            completion(list)
        }
        store.execute(query)
    }

    /// Trainings aus anderen Apps (Apple Watch, Fitness, Strava ...), höchstens 60 Tage zurück.
    private func fetchWorkouts(since: Date, completion: @escaping ([[String: Any]]) -> Void) {
        guard UserDefaults.standard.bool(forKey: requestedKey) else {
            completion([])
            return
        }
        let start = max(since, Date().addingTimeInterval(-60 * 86400))
        let predicate = HKQuery.predicateForSamples(withStart: start, end: nil)
        let sort = [NSSortDescriptor(key: HKSampleSortIdentifierStartDate, ascending: true)]
        let query = HKSampleQuery(sampleType: HKObjectType.workoutType(), predicate: predicate, limit: 500, sortDescriptors: sort) { [weak self] _, samples, _ in
            guard let self else { completion([]); return }
            let list: [[String: Any]] = (samples as? [HKWorkout] ?? []).map { w -> [String: Any] in
                let kcal = w.statistics(for: self.activeEnergy)?.sumQuantity()?.doubleValue(for: .kilocalorie()) ?? 0
                let run = w.statistics(for: self.distance)?.sumQuantity()?.doubleValue(for: .meter()) ?? 0
                let bike = w.statistics(for: self.cycling)?.sumQuantity()?.doubleValue(for: .meter()) ?? 0
                return [
                    "id": w.uuid.uuidString,
                    "pkg": w.sourceRevision.source.bundleIdentifier,
                    "src": w.sourceRevision.source.name,
                    "t": w.startDate.timeIntervalSince1970 * 1000,
                    "min": w.duration / 60,
                    "act": Self.activityKey(w.workoutActivityType),
                    "kcal": kcal,
                    "km": max(run, bike) / 1000,
                    "indoor": (w.metadata?[HKMetadataKeyIndoorWorkout] as? NSNumber)?.boolValue ?? false
                ]
            }
            completion(list)
        }
        store.execute(query)
    }

    /// Mahlzeiten aus anderen Apps (z. B. Yazio, MyFitnessPal), höchstens 30 Tage zurück.
    /// Kalorien und Makros mit derselben Quelle und Startzeit gehören zu einem Eintrag.
    private func fetchFoods(since: Date, completion: @escaping ([[String: Any]]) -> Void) {
        guard UserDefaults.standard.bool(forKey: requestedKey) else {
            completion([])
            return
        }
        let start = max(since, Date().addingTimeInterval(-30 * 86400))
        let parts: [(HKQuantityType, String, HKUnit)] = [(energy, "kcal", .kilocalorie()), (protein, "p", .gram()), (carbs, "c", .gram()), (fatTotal, "f", .gram())]
        var groups: [String: [String: Any]] = [:]
        var order: [String] = []
        let lock = NSLock()
        let group = DispatchGroup()
        for (type, key, unit) in parts {
            group.enter()
            let predicate = HKQuery.predicateForSamples(withStart: start, end: nil)
            let query = HKSampleQuery(sampleType: type, predicate: predicate, limit: 3000, sortDescriptors: nil) { _, samples, _ in
                lock.lock()
                for sample in samples as? [HKQuantitySample] ?? [] {
                    let pkg = sample.sourceRevision.source.bundleIdentifier
                    let t = (sample.startDate.timeIntervalSince1970 * 1000).rounded()
                    let id = "\(pkg)|\(Int64(t))"
                    var entry = groups[id] ?? ["id": id, "pkg": pkg, "src": sample.sourceRevision.source.name, "t": t]
                    if groups[id] == nil { order.append(id) }
                    entry[key] = ((entry[key] as? Double) ?? 0) + sample.quantity.doubleValue(for: unit)
                    if entry["name"] == nil, let name = sample.metadata?[HKMetadataKeyFoodType] as? String, !name.isEmpty { entry["name"] = name }
                    groups[id] = entry
                }
                lock.unlock()
                group.leave()
            }
            store.execute(query)
        }
        group.notify(queue: .global()) {
            completion(order.compactMap { groups[$0] }.filter { (($0["kcal"] as? Double) ?? 0) > 0 })
        }
    }

    /// Kurzer Schlüssel für die Sportart, die Web-App macht daraus den Namen in der passenden Sprache.
    private static func activityKey(_ t: HKWorkoutActivityType) -> String {
        switch t {
        case .running: return "running"
        case .walking: return "walking"
        case .hiking: return "hiking"
        case .cycling, .handCycling: return "cycling"
        case .swimming: return "swimming"
        case .traditionalStrengthTraining, .functionalStrengthTraining: return "strength"
        case .highIntensityIntervalTraining: return "hiit"
        case .crossTraining, .mixedCardio: return "cardio"
        case .elliptical: return "elliptical"
        case .rowing: return "rowing"
        case .stairClimbing, .stairs, .stepTraining: return "stairs"
        case .yoga: return "yoga"
        case .pilates: return "pilates"
        case .dance, .socialDance, .cardioDance: return "dance"
        case .soccer: return "soccer"
        case .basketball: return "basketball"
        case .tennis, .tableTennis, .badminton, .squash, .racquetball, .pickleball: return "racket"
        case .boxing, .kickboxing, .martialArts: return "boxing"
        case .coreTraining: return "core"
        case .flexibility, .cooldown, .mindAndBody: return "stretch"
        default: return "other"
        }
    }

    func read(since: Double, completion: @escaping (Bool, String) -> Void) {
        guard available else {
            completion(false, "Health nicht verfügbar")
            return
        }
        let start = Date(timeIntervalSince1970: since / 1000)
        let ownID = Bundle.main.bundleIdentifier ?? ""
        fetch(weight, unit: .gramUnit(with: .kilo), key: "kg", factor: 1, since: start) { [weak self] weights in
            guard let self else { return }
            self.fetch(self.bodyFat, unit: .percent(), key: "bf", factor: 100, since: start) { fats in
                self.fetchSteps(since: start) { stepList in
                    self.fetch(self.waist, unit: .meterUnit(with: .centi), key: "cm", factor: 1, since: start) { waists in
                        self.fetch(self.height, unit: .meterUnit(with: .centi), key: "cm", factor: 1, since: Date(timeIntervalSince1970: 0)) { heights in
                            self.fetchWorkouts(since: start) { workouts in
                                self.fetchFoods(since: start) { foods in
                                    let result: [String: Any] = ["weights": weights, "fat": fats, "steps": stepList, "waist": waists,
                                                                 "height": heights.last.map { [$0] } ?? [], "workouts": workouts,
                                                                 "foods": foods, "self": ownID]
                                    let data = (try? JSONSerialization.data(withJSONObject: result)) ?? Data()
                                    completion(true, String(data: data, encoding: .utf8) ?? "{}")
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
