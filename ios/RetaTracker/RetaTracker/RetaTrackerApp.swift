import SwiftUI
import UserNotifications
import WebKit

@main
struct RetaTrackerApp: App {
    @Environment(\.scenePhase) private var scenePhase
    @StateObject private var bridge = NativeBridge()

    init() {
        UNUserNotificationCenter.current().delegate = NotificationPresenter.shared
    }

    var body: some Scene {
        WindowGroup {
            WebContainer(bridge: bridge)
                .ignoresSafeArea()
                .background(Color(uiColor: NativeBridge.backgroundColor).ignoresSafeArea())
        }
        .onChange(of: scenePhase) { _, phase in
            if phase == .active {
                bridge.evaluate("window.__resume && window.__resume()")
            }
        }
    }
}

/// Zeigt Erinnerungen auch dann als Banner, wenn die App gerade offen ist.
final class NotificationPresenter: NSObject, UNUserNotificationCenterDelegate {
    static let shared = NotificationPresenter()

    func userNotificationCenter(_ center: UNUserNotificationCenter,
                                willPresent notification: UNNotification,
                                withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([.banner, .sound, .list])
    }
}

struct WebContainer: UIViewRepresentable {
    let bridge: NativeBridge

    func makeUIView(context: Context) -> WKWebView {
        bridge.makeWebView()
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
