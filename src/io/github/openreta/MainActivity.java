package io.github.openreta;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Vibrator;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import android.util.Base64;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.ByteArrayOutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Iterator;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public class MainActivity extends Activity {
    private static final int REQ_FILE_CHOOSER = 11;
    private static final int REQ_SAVE = 12;
    private static final int REQ_OPEN = 13;
    private static final int REQ_CAMERA = 21;
    private static final int REQ_NOTIFY = 22;
    private static final int REQ_HEALTH = 23;
    private static final int REQ_LOCATION = 24;
    private static final int REQ_BACKUP = 25;

    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private PermissionRequest pendingPermission;
    private String pendingSaveContent;
    private byte[] pendingSaveBytes;
    private HealthBridge health;
    private String sharedText;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        applyBars();
        health = new HealthBridge(this);
        sharedText = sharedFrom(getIntent());
        web = new WebView(this);
        web.setBackgroundColor(isNight() ? Color.parseColor("#0c0d18") : Color.parseColor("#eef0fb"));
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);

        web.addJavascriptInterface(new Bridge(), "AndroidApp");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                Uri uri = Uri.parse(url);
                String scheme = uri.getScheme();
                if ("file".equals(scheme)) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri));
                } catch (Exception ignored) {
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("image/*");
                try {
                    startActivityForResult(Intent.createChooser(intent, "Bild wählen"), REQ_FILE_CHOOSER);
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }

            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) {
                            request.grant(request.getResources());
                        } else {
                            pendingPermission = request;
                            requestPermissions(new String[]{Manifest.permission.CAMERA}, REQ_CAMERA);
                        }
                    }
                });
            }
        });

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl("file:///android_asset/www/index.html");
        }
    }

    private boolean isNight() {
        int mode = getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return mode == Configuration.UI_MODE_NIGHT_YES;
    }

    private void applyBars() {
        Window w = getWindow();
        boolean night = isNight();
        w.setStatusBarColor(night ? Color.parseColor("#0c0d18") : Color.parseColor("#eef0fb"));
        w.setNavigationBarColor(night ? Color.parseColor("#191b2c") : Color.WHITE);
        int flags = 0;
        if (!night) {
            flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            flags |= 0x00000010; // SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR (API 26)
        }
        w.getDecorView().setSystemUiVisibility(flags);
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        applyBars();
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (web != null) web.saveState(outState);
    }

    private static String sharedFrom(Intent i) {
        if (i == null || !Intent.ACTION_SEND.equals(i.getAction())) return null;
        CharSequence t = i.getCharSequenceExtra(Intent.EXTRA_TEXT);
        return t == null ? null : t.toString();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (Updater.handle(this, intent, updReport())) return;
        String t = sharedFrom(intent);
        if (t != null) callJs("window.__shared && window.__shared(" + JSONObject.quote(t) + ")");
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.evaluateJavascript("window.__resume && window.__resume()", null);
    }

    @Override
    public void onBackPressed() {
        if (web == null) {
            super.onBackPressed();
            return;
        }
        web.evaluateJavascript("(window.__back && window.__back()) ? 'yes' : 'no'", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String value) {
                if (value == null || !value.contains("yes")) {
                    moveTaskToBack(true);
                }
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        if (requestCode == REQ_LOCATION) {
            callJs("window.__runPerm && window.__runPerm(" + hasLocation() + ")");
            return;
        }
        if (requestCode == REQ_HEALTH) {
            callJs("window.__healthStatus && window.__healthStatus(" + health.status().toString() + ")");
            return;
        }
        if (requestCode == REQ_CAMERA && pendingPermission != null) {
            if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) {
                pendingPermission.grant(pendingPermission.getResources());
            } else {
                pendingPermission.deny();
            }
            pendingPermission = null;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE_CHOOSER) {
            if (fileCallback != null) {
                Uri[] result = null;
                if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                    result = new Uri[]{data.getData()};
                }
                fileCallback.onReceiveValue(result);
                fileCallback = null;
            }
        } else if (requestCode == REQ_SAVE) {
            boolean ok = false;
            if (resultCode == RESULT_OK && data != null && data.getData() != null && (pendingSaveContent != null || pendingSaveBytes != null)) {
                try {
                    OutputStream out = getContentResolver().openOutputStream(data.getData(), "wt");
                    out.write(pendingSaveBytes != null ? pendingSaveBytes : pendingSaveContent.getBytes(StandardCharsets.UTF_8));
                    out.close();
                    ok = true;
                } catch (Exception ignored) {
                }
            }
            pendingSaveContent = null;
            pendingSaveBytes = null;
            callJs("window.__onSaved && window.__onSaved(" + ok + ")");
        } else if (requestCode == REQ_BACKUP) {
            boolean ok = false;
            String name = "";
            if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                Uri uri = data.getData();
                try {
                    getContentResolver().takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
                    getSharedPreferences("backup", MODE_PRIVATE).edit().putString("uri", uri.toString()).apply();
                    name = backupName(uri);
                    ok = writeBackup(uri, pendingBackup);
                } catch (Exception ignored) {
                }
            }
            pendingBackup = null;
            callJs("window.__backupLinked && window.__backupLinked(" + ok + "," + JSONObject.quote(name) + ")");
        } else if (requestCode == REQ_OPEN) {
            String text = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                try {
                    InputStream in = getContentResolver().openInputStream(data.getData());
                    BufferedReader reader = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8));
                    StringBuilder sb = new StringBuilder();
                    char[] buf = new char[8192];
                    int n;
                    while ((n = reader.read(buf)) > 0) sb.append(buf, 0, n);
                    reader.close();
                    text = sb.toString();
                } catch (Exception ignored) {
                }
            }
            callJs("window.__onFile && window.__onFile(" + (text == null ? "null" : JSONObject.quote(text)) + ")");
        }
    }

    private String pendingBackup;

    private boolean writeBackup(Uri uri, String json) {
        if (uri == null || json == null) return false;
        try {
            OutputStream out = getContentResolver().openOutputStream(uri, "wt");
            if (out == null) return false;
            out.write(json.getBytes(StandardCharsets.UTF_8));
            out.close();
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    private String backupName(Uri uri) {
        String where = uri.getAuthority() != null && uri.getAuthority().contains("google.android.apps.docs") ? "Google Drive" : "";
        String file = "";
        try {
            android.database.Cursor c = getContentResolver().query(uri, new String[]{android.provider.OpenableColumns.DISPLAY_NAME}, null, null, null);
            if (c != null) {
                if (c.moveToFirst()) file = c.getString(0);
                c.close();
            }
        } catch (Exception ignored) {
        }
        return where.isEmpty() ? file : where + (file.isEmpty() ? "" : ": " + file);
    }

    private Uri backupUri() {
        String s = getSharedPreferences("backup", MODE_PRIVATE).getString("uri", null);
        return s == null ? null : Uri.parse(s);
    }

    private boolean hasLocation() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    private Updater.Report updReport() {
        return new Updater.Report() {
            @Override
            public void js(String code) {
                callJs(code);
            }
        };
    }

    private void callJs(final String js) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) web.evaluateJavascript(js, null);
            }
        });
    }

    /** Wird aus JavaScript als window.AndroidApp aufgerufen. */
    public class Bridge {
        /* ---------- Cloud-Sicherung (Google Drive oder anderer Speicher über das Android-Dateisystem) ---------- */
        @JavascriptInterface
        public String backupStatus() {
            Uri u = backupUri();
            try {
                JSONObject o = new JSONObject();
                o.put("linked", u != null);
                o.put("name", u == null ? "" : backupName(u));
                return o.toString();
            } catch (Exception e) {
                return "{\"linked\":false}";
            }
        }

        @JavascriptInterface
        public void backupLink(final String name, final String json) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    pendingBackup = json;
                    Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("application/json");
                    intent.putExtra(Intent.EXTRA_TITLE, name);
                    intent.addFlags(Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
                    try {
                        startActivityForResult(intent, REQ_BACKUP);
                    } catch (Exception e) {
                        callJs("window.__backupLinked && window.__backupLinked(false,\"\")");
                    }
                }
            });
        }

        @JavascriptInterface
        public void backupWrite(final String json) {
            new Thread(new Runnable() {
                @Override
                public void run() {
                    boolean ok = writeBackup(backupUri(), json);
                    callJs("window.__backupDone && window.__backupDone(" + ok + ")");
                }
            }).start();
        }

        @JavascriptInterface
        public void backupRead() {
            new Thread(new Runnable() {
                @Override
                public void run() {
                    String text = null;
                    Uri u = backupUri();
                    if (u != null) {
                        try {
                            InputStream in = getContentResolver().openInputStream(u);
                            BufferedReader r = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8));
                            StringBuilder sb = new StringBuilder();
                            char[] buf = new char[8192];
                            int n;
                            while ((n = r.read(buf)) > 0) sb.append(buf, 0, n);
                            r.close();
                            text = sb.toString();
                        } catch (Exception ignored) {
                        }
                    }
                    callJs("window.__onFile && window.__onFile(" + (text == null ? "null" : JSONObject.quote(text)) + ")");
                }
            }).start();
        }

        @JavascriptInterface
        public void backupUnlink() {
            Uri u = backupUri();
            if (u != null) {
                try {
                    getContentResolver().releasePersistableUriPermission(u, Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
                } catch (Exception ignored) {
                }
            }
            getSharedPreferences("backup", MODE_PRIVATE).edit().remove("uri").apply();
        }

        @JavascriptInterface
        public void saveBase64(final String name, final String mime, final String b64) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        pendingSaveBytes = Base64.decode(b64, Base64.DEFAULT);
                    } catch (Exception e) {
                        callJs("window.__onSaved && window.__onSaved(false)");
                        return;
                    }
                    pendingSaveContent = null;
                    Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType(mime);
                    intent.putExtra(Intent.EXTRA_TITLE, name);
                    try {
                        startActivityForResult(intent, REQ_SAVE);
                    } catch (Exception e) {
                        pendingSaveBytes = null;
                        callJs("window.__onSaved && window.__onSaved(false)");
                    }
                }
            });
        }

        /* ---------- Zwischenablage und Teilen ---------- */
        @JavascriptInterface
        public String clipRead() {
            try {
                android.content.ClipboardManager cm = (android.content.ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                if (cm == null || !cm.hasPrimaryClip() || cm.getPrimaryClip().getItemCount() == 0) return "";
                CharSequence t = cm.getPrimaryClip().getItemAt(0).coerceToText(MainActivity.this);
                return t == null ? "" : t.toString();
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public void clipWrite(String text) {
            try {
                android.content.ClipboardManager cm = (android.content.ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(android.content.ClipData.newPlainText("OpenReta", text));
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public String takeShared() {
            String t = sharedText;
            sharedText = null;
            return t == null ? "" : t;
        }

        /* ---------- GPS-Lauf ---------- */
        @JavascriptInterface
        public String runPermission() {
            if (hasLocation()) return "granted";
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    java.util.ArrayList<String> p = new java.util.ArrayList<>();
                    p.add(Manifest.permission.ACCESS_FINE_LOCATION);
                    p.add(Manifest.permission.ACCESS_COARSE_LOCATION);
                    if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
                        p.add("android.permission.POST_NOTIFICATIONS");
                    }
                    requestPermissions(p.toArray(new String[0]), REQ_LOCATION);
                }
            });
            return "asking";
        }

        @JavascriptInterface
        public boolean runStart(String cfg) {
            if (!hasLocation()) return false;
            boolean voice = true;
            try {
                JSONObject o = new JSONObject(cfg);
                voice = o.optBoolean("voice", true);
                RunService.words = o;
            } catch (Exception ignored) {
            }
            RunService.begin(MainActivity.this, voice);
            return true;
        }

        @JavascriptInterface
        public void runPause() {
            RunService.pause();
        }

        @JavascriptInterface
        public void runResume() {
            if (hasLocation()) RunService.resume(MainActivity.this);
        }

        @JavascriptInterface
        public void runVoice(boolean on) {
            synchronized (RunService.LOCK) {
                RunService.voice = on;
            }
        }

        @JavascriptInterface
        public void runStop() {
            RunService.stop(MainActivity.this);
        }

        @JavascriptInterface
        public void runClear() {
            RunService.clear(MainActivity.this);
        }

        @JavascriptInterface
        public String runState(int from) {
            return RunService.state(MainActivity.this, from);
        }

        @JavascriptInterface
        public boolean isApp() {
            return true;
        }

        @JavascriptInterface
        public void schedule(int id, double at, String title, String text) {
            Reminders.store(MainActivity.this, id, (long) at, title, text);
            Reminders.schedule(MainActivity.this, id, (long) at, title, text);
        }

        @JavascriptInterface
        public void cancel(int id) {
            Reminders.cancel(MainActivity.this, id);
        }

        @JavascriptInterface
        public void requestNotifications() {
            if (Build.VERSION.SDK_INT >= 33
                    && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, REQ_NOTIFY);
                    }
                });
            }
        }

        @JavascriptInterface
        public void vibrate(int ms) {
            try {
                Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
                if (v != null) v.vibrate(ms);
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public void saveFile(final String name, final String mime, final String content) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    pendingSaveContent = content;
                    Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType(mime);
                    intent.putExtra(Intent.EXTRA_TITLE, name);
                    try {
                        startActivityForResult(intent, REQ_SAVE);
                    } catch (Exception e) {
                        pendingSaveContent = null;
                        callJs("window.__onSaved && window.__onSaved(false)");
                    }
                }
            });
        }

        /** Datei über das Teilen-Menü weitergeben (Drive, Dateien, E-Mail …). Antwort über window.__onShared(true/false). */
        @JavascriptInterface
        public void shareFile(final String name, final String mime, final String content) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        java.io.File dir = ShareProvider.dir(MainActivity.this);
                        java.io.File[] old = dir.listFiles();
                        if (old != null) for (java.io.File f : old) f.delete();
                        String safe = name.replaceAll("[^A-Za-z0-9._-]", "_");
                        java.io.File f = new java.io.File(dir, safe);
                        java.io.FileOutputStream out = new java.io.FileOutputStream(f);
                        out.write(content.getBytes(StandardCharsets.UTF_8));
                        out.close();
                        Uri uri = Uri.parse("content://" + ShareProvider.AUTH + "/" + safe);
                        Intent send = new Intent(Intent.ACTION_SEND);
                        send.setType(mime);
                        send.putExtra(Intent.EXTRA_STREAM, uri);
                        send.putExtra(Intent.EXTRA_SUBJECT, safe);
                        send.setClipData(android.content.ClipData.newRawUri(safe, uri));
                        send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        startActivity(Intent.createChooser(send, "Sicherung speichern").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
                        callJs("window.__onShared && window.__onShared(true)");
                    } catch (Exception e) {
                        callJs("window.__onShared && window.__onShared(false)");
                    }
                }
            });
        }

        @JavascriptInterface
        public void openFile() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("*/*");
                    try {
                        startActivityForResult(intent, REQ_OPEN);
                    } catch (Exception e) {
                        callJs("window.__onFile && window.__onFile(null)");
                    }
                }
            });
        }

        /** App-Update: Version, Erlaubnis, Einstellungen öffnen, herunterladen und installieren. */
        @JavascriptInterface
        public String appVersion() {
            try {
                return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public boolean updateCanInstall() {
            return Updater.canInstall(MainActivity.this);
        }

        @JavascriptInterface
        public void updateOpenSettings() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Updater.openInstallSettings(MainActivity.this);
                }
            });
        }

        @JavascriptInterface
        public void updateInstall(String url) {
            Updater.install(MainActivity.this, url, updReport());
        }

        /** Netzwerkanfrage ohne Browser-Einschränkungen (CORS). Antwort kommt über window.__http. */
        @JavascriptInterface
        public void http(final int id, final String method, final String url, final String headersJson, final String body) {
            new Thread(new Runnable() {
                @Override
                public void run() {
                    int status = 0;
                    String text = "";
                    HttpURLConnection con = null;
                    try {
                        con = (HttpURLConnection) new URL(url).openConnection();
                        con.setRequestMethod(method);
                        con.setConnectTimeout(20000);
                        con.setReadTimeout(90000);
                        JSONObject h = new JSONObject(headersJson == null || headersJson.isEmpty() ? "{}" : headersJson);
                        Iterator<String> keys = h.keys();
                        while (keys.hasNext()) {
                            String k = keys.next();
                            con.setRequestProperty(k, h.getString(k));
                        }
                        con.setRequestProperty("User-Agent", "OpenReta/1.5 (Android; privat)");
                        if (body != null && !body.isEmpty()) {
                            byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
                            con.setDoOutput(true);
                            con.setFixedLengthStreamingMode(bytes.length);
                            OutputStream out = con.getOutputStream();
                            out.write(bytes);
                            out.close();
                        }
                        status = con.getResponseCode();
                        InputStream in = status >= 400 ? con.getErrorStream() : con.getInputStream();
                        if (in != null) {
                            ByteArrayOutputStream buf = new ByteArrayOutputStream();
                            byte[] chunk = new byte[8192];
                            int n;
                            while ((n = in.read(chunk)) > 0) buf.write(chunk, 0, n);
                            in.close();
                            text = new String(buf.toByteArray(), StandardCharsets.UTF_8);
                        }
                    } catch (Exception e) {
                        status = 0;
                        text = String.valueOf(e.getMessage());
                    } finally {
                        if (con != null) con.disconnect();
                    }
                    callJs("window.__http && window.__http(" + id + "," + status + "," + JSONObject.quote(text) + ")");
                }
            }).start();
        }

        private File photoFile(String id) {
            if (id == null || !id.matches("[A-Za-z0-9_-]{1,64}")) return null;
            File dir = new File(getFilesDir(), "photos");
            if (!dir.exists()) dir.mkdirs();
            return new File(dir, id + ".jpg");
        }

        @JavascriptInterface
        public boolean photoSave(String id, String base64) {
            File f = photoFile(id);
            if (f == null) return false;
            try {
                byte[] bytes = Base64.decode(base64, Base64.DEFAULT);
                FileOutputStream out = new FileOutputStream(f);
                out.write(bytes);
                out.close();
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public String photoLoad(String id) {
            File f = photoFile(id);
            if (f == null || !f.exists()) return null;
            try {
                FileInputStream in = new FileInputStream(f);
                ByteArrayOutputStream buf = new ByteArrayOutputStream();
                byte[] chunk = new byte[16384];
                int n;
                while ((n = in.read(chunk)) > 0) buf.write(chunk, 0, n);
                in.close();
                return Base64.encodeToString(buf.toByteArray(), Base64.NO_WRAP);
            } catch (Exception e) {
                return null;
            }
        }

        @JavascriptInterface
        public void photoDelete(String id) {
            File f = photoFile(id);
            if (f != null && f.exists()) f.delete();
        }

        @JavascriptInterface
        public String healthStatus() {
            return health.status().toString();
        }

        @JavascriptInterface
        public void healthRequest() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (health.manager() == null) {
                        callJs("window.__healthStatus && window.__healthStatus(" + health.status().toString() + ")");
                        return;
                    }
                    requestPermissions(HealthBridge.PERMISSIONS, REQ_HEALTH);
                }
            });
        }

        @JavascriptInterface
        public void healthOpenSettings() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    String[] actions = {"android.health.connect.action.MANAGE_HEALTH_PERMISSIONS", "android.health.connect.action.HEALTH_HOME_SETTINGS"};
                    for (String a : actions) {
                        try {
                            Intent i = new Intent(a);
                            if (a.contains("MANAGE")) i.putExtra("android.intent.extra.PACKAGE_NAME", getPackageName());
                            startActivity(i);
                            return;
                        } catch (Exception ignored) {
                        }
                    }
                }
            });
        }

        private HealthBridge.Done reply(final int id) {
            return new HealthBridge.Done() {
                @Override
                public void done(boolean ok, String message) {
                    callJs("window.__healthDone && window.__healthDone(" + id + "," + ok + "," + JSONObject.quote(message == null ? "" : message) + ")");
                }
            };
        }

        @JavascriptInterface
        public void healthWrite(int id, String json) {
            health.write(json, reply(id));
        }

        @JavascriptInterface
        public void healthDelete(int id, String type, String recordId) {
            health.delete(type, recordId, reply(id));
        }

        @JavascriptInterface
        public void healthRead(int id, double since) {
            health.read((long) since, reply(id));
        }

        @JavascriptInterface
        public void openUrl(final String url) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
                    } catch (Exception ignored) {
                    }
                }
            });
        }
    }
}
