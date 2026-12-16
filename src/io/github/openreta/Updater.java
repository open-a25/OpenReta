package io.github.openreta;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Lädt eine neue Version von GitHub und übergibt sie dem Paketinstaller von Android.
 * Android zeigt danach selbst "Aktualisieren?" an. Es wird nur installiert, wenn die neue APK
 * mit demselben Schlüssel signiert ist wie die installierte App, sonst lehnt Android sie ab.
 */
final class Updater {
    static final String ACTION = "io.github.openreta.UPDATE_STATUS";
    private static final String ALLOWED = "https://github.com/open-a25/OpenReta/releases/download/";
    private static volatile boolean busy;

    interface Report { void js(String code); }

    private Updater() {}

    /** Darf die App Installationen anstoßen? (Einstellung "Unbekannte Apps installieren") */
    static boolean canInstall(Activity a) {
        if (Build.VERSION.SDK_INT < 26) return true;
        try {
            Object pm = a.getPackageManager();
            return (Boolean) pm.getClass().getMethod("canRequestPackageInstalls").invoke(pm);
        } catch (Exception e) {
            return true;
        }
    }

    static void openInstallSettings(Activity a) {
        try {
            a.startActivity(new Intent("android.settings.MANAGE_UNKNOWN_APP_SOURCES", Uri.parse("package:" + a.getPackageName())));
        } catch (Exception e) {
            a.startActivity(new Intent(Settings.ACTION_SECURITY_SETTINGS));
        }
    }

    static void install(final Activity a, final String url, final Report r) {
        if (url == null || !url.startsWith(ALLOWED) || !url.endsWith(".apk")) {
            r.js("window.__upd && window.__upd('fail','url')");
            return;
        }
        if (busy) return;
        busy = true;
        new Thread(new Runnable() {
            @Override
            public void run() {
                PackageInstaller.Session session = null;
                HttpURLConnection con = null;
                try {
                    PackageInstaller pi = a.getPackageManager().getPackageInstaller();
                    PackageInstaller.SessionParams params = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                    params.setAppPackageName(a.getPackageName());
                    int id = pi.createSession(params);
                    session = pi.openSession(id);

                    URL u = new URL(url);
                    for (int hop = 0; hop < 6; hop++) {
                        con = (HttpURLConnection) u.openConnection();
                        con.setInstanceFollowRedirects(false);
                        con.setConnectTimeout(20000);
                        con.setReadTimeout(60000);
                        con.setRequestProperty("User-Agent", "OpenReta-Update");
                        int code = con.getResponseCode();
                        if (code >= 300 && code < 400) {
                            String loc = con.getHeaderField("Location");
                            con.disconnect();
                            u = new URL(u, loc);
                            if (!"https".equals(u.getProtocol())) throw new Exception("http");
                            continue;
                        }
                        if (code != 200) throw new Exception("HTTP " + code);
                        break;
                    }
                    long total = con.getContentLength();
                    InputStream in = con.getInputStream();
                    OutputStream out = session.openWrite("OpenReta.apk", 0, total > 0 ? total : -1);
                    byte[] buf = new byte[65536];
                    long done = 0;
                    int n, last = -1;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n);
                        done += n;
                        int pct = total > 0 ? (int) (done * 100 / total) : -1;
                        if (pct != last) {
                            last = pct;
                            r.js("window.__upd && window.__upd('progress'," + pct + ")");
                        }
                    }
                    session.fsync(out);
                    out.close();
                    in.close();
                    if (total > 0 && done != total) throw new Exception("short");

                    Intent back = new Intent(a, MainActivity.class).setAction(ACTION);
                    int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? 0x02000000 /* FLAG_MUTABLE */ : 0);
                    PendingIntent pend = PendingIntent.getActivity(a, 77, back, flags);
                    r.js("window.__upd && window.__upd('install',100)");
                    session.commit(pend.getIntentSender());
                    session.close();
                    session = null;
                } catch (Exception e) {
                    if (session != null) {
                        try { session.abandon(); } catch (Exception x) { /* egal */ }
                    }
                    r.js("window.__upd && window.__upd('fail','net')");
                } finally {
                    if (con != null) con.disconnect();
                    busy = false;
                }
            }
        }).start();
    }

    /** Rückmeldung des Paketinstallers, kommt über onNewIntent der MainActivity. */
    static boolean handle(Activity a, Intent intent, Report r) {
        if (intent == null || !ACTION.equals(intent.getAction())) return false;
        int status = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, -999);
        if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent confirm = intent.getParcelableExtra(Intent.EXTRA_INTENT);
            if (confirm != null) {
                confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                try {
                    a.startActivity(confirm);
                    r.js("window.__upd && window.__upd('confirm',0)");
                } catch (Exception e) {
                    r.js("window.__upd && window.__upd('fail','start')");
                }
            }
        } else if (status == PackageInstaller.STATUS_SUCCESS) {
            r.js("window.__upd && window.__upd('done',0)");
        } else if (status == PackageInstaller.STATUS_FAILURE_ABORTED) {
            r.js("window.__upd && window.__upd('fail','aborted')");
        } else if (status == PackageInstaller.STATUS_FAILURE_CONFLICT || status == PackageInstaller.STATUS_FAILURE_INCOMPATIBLE) {
            r.js("window.__upd && window.__upd('fail','sign')");
        } else {
            r.js("window.__upd && window.__upd('fail','install')");
        }
        return true;
    }
}
