package io.github.openreta;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.speech.tts.TextToSpeech;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.lang.reflect.Constructor;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Locale;

/**
 * Zeichnet einen Lauf per GPS auf, auch bei ausgeschaltetem Bildschirm.
 * Punkte: [Zeit ms, Breite, Länge, Höhe, Genauigkeit, Abschnitt]. Die Web-App rechnet daraus alles Weitere.
 */
public class RunService extends Service implements LocationListener, SensorEventListener {
    static final String CHANNEL = "lauf";
    static final int NOTE_ID = 4711;
    private static final int FLAG_IMMUTABLE = 0x04000000;

    /* Zustand liegt statisch im Prozess, damit die App ihn jederzeit abfragen kann. */
    static final Object LOCK = new Object();
    static final ArrayList<double[]> PTS = new ArrayList<>();
    static boolean active, paused, voice = true;
    static long start, pausedMs, pausedAt;
    static int seg;
    static String src = "gps";
    static double dist, lastAcc = -1;
    private static double[] anchor;
    private static int nextKm = 1;
    private static long lastKmMoving;
    /* Auto-Pause: Steht man länger als 10 Sekunden (keine 4 m Bewegung), zählt die Standzeit bis auf 3 Sekunden nicht als Laufzeit. */
    private static long autoMs;
    private static boolean goalSaid, halfSaid;
    static boolean autoPause() { return words.optBoolean("auto", false); }
    static volatile RunService instance;
    static JSONObject words = new JSONObject();
    static String w(String k, String def) { return words.optString(k, def); }

    private LocationManager lm;
    private SensorManager sm;
    private double baro = Double.NaN, baroRef = Double.NaN;
    private TextToSpeech tts;
    private boolean ttsReady;
    private PowerManager.WakeLock wake;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private long lastSave;

    /* ---------- Steuerung aus der App ---------- */

    static void begin(Context c, boolean withVoice) {
        synchronized (LOCK) {
            PTS.clear();
            active = true;
            paused = false;
            start = System.currentTimeMillis();
            pausedMs = 0;
            pausedAt = 0;
            seg = 0;
            dist = 0;
            anchor = null;
            nextKm = 1;
            lastKmMoving = 0;
            lastAcc = -1;
            autoMs = 0;
            goalSaid = false;
            halfSaid = false;
            voice = withVoice;
        }
        launch(c);
    }

    static void launch(Context c) {
        Intent i = new Intent(c, RunService.class);
        try {
            Context.class.getMethod("startForegroundService", Intent.class).invoke(c, i);
        } catch (Throwable t) {
            c.startService(i);
        }
    }

    static void pause() {
        synchronized (LOCK) {
            if (!active || paused) return;
            paused = true;
            pausedAt = System.currentTimeMillis();
        }
        RunService s = instance;
        if (s != null) s.updateNote();
    }

    static void resume(Context c) {
        synchronized (LOCK) {
            if (!active) return;
            if (paused) {
                pausedMs += System.currentTimeMillis() - pausedAt;
                paused = false;
                pausedAt = 0;
                seg++;
                anchor = null;
            }
        }
        if (instance == null) launch(c); else instance.updateNote();
    }

    static void stop(Context c) {
        synchronized (LOCK) {
            if (active && paused) {
                pausedMs += System.currentTimeMillis() - pausedAt;
                pausedAt = 0;
            }
            if (active) {
                active = false;
                paused = false;
                stoppedAt = System.currentTimeMillis();
            }
        }
        save(c);
        RunService s = instance;
        if (s != null) s.stopSelf();
    }

    static long stoppedAt;

    static void clear(Context c) {
        synchronized (LOCK) {
            PTS.clear();
            active = false;
            paused = false;
            start = 0;
            dist = 0;
        }
        new File(c.getFilesDir(), "run.json").delete();
        RunService s = instance;
        if (s != null) s.stopSelf();
    }

    static long moving(long now) {
        synchronized (LOCK) {
            if (start == 0) return 0;
            long end = active ? now : stoppedAt;
            long p = pausedMs + (paused ? now - pausedAt : 0);
            long still = 0;
            if (autoPause() && active && !paused && anchor != null && (int) anchor[5] == seg && now - anchor[0] > 10000) still = now - (long) anchor[0] - 3000;
            return Math.max(end - start - p - autoMs - still, 0);
        }
    }

    static String state(Context c, int from) {
        restore(c);
        try {
            JSONObject o = new JSONObject();
            synchronized (LOCK) {
                o.put("active", active);
                o.put("paused", paused);
                o.put("start", start);
                o.put("pausedMs", pausedMs);
                o.put("pausedAt", pausedAt);
                o.put("stoppedAt", stoppedAt);
                o.put("src", src);
                o.put("dist", dist);
                o.put("acc", lastAcc);
                o.put("voice", voice);
                o.put("autoMs", autoMs);
                o.put("goalSaid", goalSaid);
                o.put("halfSaid", halfSaid);
                o.put("words", words);
                o.put("n", PTS.size());
                o.put("running", instance != null);
                JSONArray a = new JSONArray();
                for (int i = Math.max(from, 0); i < PTS.size(); i++) {
                    double[] p = PTS.get(i);
                    JSONArray q = new JSONArray();
                    q.put((long) p[0]);
                    q.put(Math.round(p[1] * 1e6) / 1e6);
                    q.put(Math.round(p[2] * 1e6) / 1e6);
                    q.put(Double.isNaN(p[3]) ? JSONObject.NULL : Math.round(p[3] * 10) / 10.0);
                    q.put(Math.round(p[4]));
                    q.put((int) p[5]);
                    a.put(q);
                }
                o.put("pts", a);
            }
            return o.toString();
        } catch (Exception e) {
            return "{\"active\":false,\"pts\":[]}";
        }
    }

    /* Sichert den Lauf, falls Android die App zwischendurch beendet. */
    static void save(Context c) {
        try {
            String s = state(c, 0);
            FileOutputStream out = new FileOutputStream(new File(c.getFilesDir(), "run.json"));
            out.write(s.getBytes(StandardCharsets.UTF_8));
            out.close();
        } catch (Exception ignored) {
        }
    }

    private static boolean restored;

    static void restore(Context c) {
        synchronized (LOCK) {
            if (restored) return;
            restored = true;
            if (start != 0) return;
        }
        try {
            File f = new File(c.getFilesDir(), "run.json");
            if (!f.exists()) return;
            FileInputStream in = new FileInputStream(f);
            byte[] buf = new byte[(int) f.length()];
            int off = 0, n;
            while (off < buf.length && (n = in.read(buf, off, buf.length - off)) > 0) off += n;
            in.close();
            JSONObject o = new JSONObject(new String(buf, 0, off, StandardCharsets.UTF_8));
            synchronized (LOCK) {
                start = o.optLong("start");
                pausedMs = o.optLong("pausedMs");
                stoppedAt = o.optLong("stoppedAt");
                src = o.optString("src", "gps");
                dist = o.optDouble("dist", 0);
                voice = o.optBoolean("voice", true);
                autoMs = o.optLong("autoMs");
                goalSaid = o.optBoolean("goalSaid");
                halfSaid = o.optBoolean("halfSaid");
                JSONObject wo = o.optJSONObject("words");
                if (wo != null) words = wo;
                boolean wasActive = o.optBoolean("active");
                JSONArray a = o.optJSONArray("pts");
                PTS.clear();
                for (int i = 0; a != null && i < a.length(); i++) {
                    JSONArray q = a.getJSONArray(i);
                    PTS.add(new double[]{q.getDouble(0), q.getDouble(1), q.getDouble(2), q.isNull(3) ? Double.NaN : q.getDouble(3), q.getDouble(4), q.getInt(5)});
                }
                seg = PTS.isEmpty() ? 0 : (int) PTS.get(PTS.size() - 1)[5] + 1;
                if (wasActive) {
                    /* Die App wurde unterbrochen: als pausiert weiterführen, der Nutzer kann fortsetzen oder beenden. */
                    active = true;
                    paused = true;
                    pausedAt = o.optBoolean("paused") ? o.optLong("pausedAt") : (PTS.isEmpty() ? start : (long) PTS.get(PTS.size() - 1)[0]);
                } else {
                    active = false;
                }
            }
        } catch (Exception ignored) {
        }
    }

    /* ---------- Dienst ---------- */

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
        ensureChannel(this);
        startForeground(NOTE_ID, buildNote());
        PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
        if (pm != null) {
            wake = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "OpenReta:Lauf");
            wake.acquire(6 * 3600 * 1000L);
        }
        lm = (LocationManager) getSystemService(LOCATION_SERVICE);
        try {
            lm.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000, 0, this, Looper.getMainLooper());
        } catch (SecurityException | IllegalArgumentException e) {
            stopSelf();
            return;
        }
        sm = (SensorManager) getSystemService(SENSOR_SERVICE);
        Sensor p = sm == null ? null : sm.getDefaultSensor(Sensor.TYPE_PRESSURE);
        synchronized (LOCK) {
            if (PTS.isEmpty()) src = p != null ? "baro" : "gps";
        }
        if (p != null && "baro".equals(src)) sm.registerListener(this, p, SensorManager.SENSOR_DELAY_NORMAL);
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                if (status == TextToSpeech.SUCCESS) {
                    String tag = w("lang", "de-DE");
                    try { tts.setLanguage((Locale) Locale.class.getMethod("forLanguageTag", String.class).invoke(null, tag.replace("-u-nu-latn", ""))); } catch (Throwable t) { tts.setLanguage(Locale.GERMAN); }
                    ttsReady = true;
                }
            }
        });
        handler.postDelayed(ticker, 5000);
    }

    private final Runnable ticker = new Runnable() {
        @Override
        public void run() {
            updateNote();
            handler.postDelayed(this, 5000);
        }
    };

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        handler.removeCallbacks(ticker);
        try {
            if (lm != null) lm.removeUpdates(this);
        } catch (Exception ignored) {
        }
        if (sm != null) sm.unregisterListener(this);
        if (tts != null) tts.shutdown();
        if (wake != null && wake.isHeld()) wake.release();
        instance = null;
        save(this);
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onLocationChanged(Location l) {
        double alt;
        synchronized (LOCK) {
            lastAcc = l.hasAccuracy() ? l.getAccuracy() : 99;
            if (!active || paused) return;
            if ("baro".equals(src)) alt = Double.isNaN(baro) ? Double.NaN : baro;
            else alt = l.hasAltitude() ? l.getAltitude() : Double.NaN;
            double[] p = {System.currentTimeMillis(), l.getLatitude(), l.getLongitude(), alt, lastAcc, seg};
            PTS.add(p);
            if (lastAcc <= 30) {
                if (anchor == null || (int) anchor[5] != seg) {
                    anchor = p;
                } else {
                    double d = meters(anchor[1], anchor[2], p[1], p[2]);
                    double dt = (p[0] - anchor[0]) / 1000.0;
                    if (d >= 4) {
                        if (dt <= 0 || d / dt <= 12) dist += d;
                        if (autoPause() && p[0] - anchor[0] > 10000) autoMs += (long) (p[0] - anchor[0]) - 3000;
                        anchor = p;
                    }
                }
            }
        }
        checkKm();
        checkGoal();
        long now = System.currentTimeMillis();
        if (now - lastSave > 15000) {
            lastSave = now;
            save(this);
        }
    }

    private void checkKm() {
        long mv = moving(System.currentTimeMillis());
        int km;
        long split;
        synchronized (LOCK) {
            if (dist < nextKm * 1000) return;
            km = nextKm;
            split = mv - lastKmMoving;
            lastKmMoving = mv;
            nextKm++;
            if (!voice) return;
        }
        speak(km + " " + w("km", "Kilometer") + ". " + w("time", "Zeit") + " " + spoken(mv) + ". " + w("last", "Letzter Kilometer") + " " + spoken(split) + ". " + w("avg", "Durchschnitt") + " " + spoken(mv / km) + " " + w("perkm", "pro Kilometer") + ".");
    }

    /* Laufziel: Ansage bei Halbzeit und am Ziel (Strecke oder Zeit). */
    private void checkGoal() {
        long mv = moving(System.currentTimeMillis());
        double gk = words.optDouble("goalKm", 0), gm = words.optDouble("goalMin", 0), part;
        String text = null;
        synchronized (LOCK) {
            if (!voice || !active || paused || goalSaid) return;
            if (gk > 0) part = dist / (gk * 1000);
            else if (gm > 0) part = mv / (gm * 60000);
            else return;
            if (part >= 1) { goalSaid = true; text = w("goal", "Ziel erreicht") + ". " + w("time", "Zeit") + " " + spoken(mv) + "."; }
            else if (part >= .5 && !halfSaid) { halfSaid = true; text = w("half", "Halbzeit"); }
        }
        if (text != null) speak(text);
    }

    private static String spoken(long ms) {
        long s = ms / 1000, h = s / 3600, m = (s % 3600) / 60, sec = s % 60;
        StringBuilder b = new StringBuilder();
        if (h > 0) b.append(h).append(" ").append(h == 1 ? w("h1", "Stunde") : w("h2", "Stunden")).append(" ");
        b.append(m).append(" ").append(m == 1 ? w("m1", "Minute") : w("m2", "Minuten")).append(" ");
        b.append(sec).append(" ").append(sec == 1 ? w("s1", "Sekunde") : w("s2", "Sekunden"));
        return b.toString();
    }

    private void speak(String text) {
        if (tts == null || !ttsReady) return;
        try {
            tts.speak(text, TextToSpeech.QUEUE_ADD, null, "km" + System.currentTimeMillis());
        } catch (Throwable ignored) {
        }
    }

    static double meters(double la1, double lo1, double la2, double lo2) {
        double r = 6371000, p1 = Math.toRadians(la1), p2 = Math.toRadians(la2);
        double dp = p2 - p1, dl = Math.toRadians(lo2 - lo1);
        double a = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
        return 2 * r * Math.asin(Math.min(1, Math.sqrt(a)));
    }

    @Override
    public void onStatusChanged(String provider, int status, Bundle extras) {
    }

    @Override
    public void onProviderEnabled(String provider) {
    }

    @Override
    public void onProviderDisabled(String provider) {
    }

    @Override
    public void onSensorChanged(SensorEvent e) {
        double h = SensorManager.getAltitude(SensorManager.PRESSURE_STANDARD_ATMOSPHERE, e.values[0]);
        if (Double.isNaN(baroRef)) baroRef = h;
        /* Leicht geglättet, nur Höhenunterschiede zählen. */
        baro = Double.isNaN(baro) ? h - baroRef : baro + 0.2 * ((h - baroRef) - baro);
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {
    }

    /* ---------- Benachrichtigung ---------- */

    static void ensureChannel(Context c) {
        try {
            NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            Class<?> channelClass = Class.forName("android.app.NotificationChannel");
            Constructor<?> ctor = channelClass.getConstructor(String.class, CharSequence.class, int.class);
            Object channel = ctor.newInstance(CHANNEL, "Laufen", 2 /* IMPORTANCE_LOW */);
            NotificationManager.class.getMethod("createNotificationChannel", channelClass).invoke(nm, channel);
        } catch (Throwable ignored) {
        }
    }

    private Notification buildNote() {
        Notification.Builder b;
        try {
            Constructor<Notification.Builder> ctor = Notification.Builder.class.getConstructor(Context.class, String.class);
            b = ctor.newInstance(this, CHANNEL);
        } catch (Throwable t) {
            b = new Notification.Builder(this);
        }
        Intent open = new Intent(this, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(this, 900, open, PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE);
        long mv = moving(System.currentTimeMillis()) / 1000;
        String time = (mv >= 3600 ? (mv / 3600) + ":" : "") + String.format(Locale.GERMAN, mv >= 3600 ? "%02d:%02d" : "%d:%02d", (mv % 3600) / 60, mv % 60);
        String km = String.format(Locale.GERMAN, "%.2f km", dist / 1000);
        b.setSmallIcon(R.drawable.ic_stat)
                .setContentTitle(paused ? w("pause", "Lauf pausiert") : w("run", "Lauf läuft"))
                .setContentText(km + ", " + time)
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setColor(0xFF16A896)
                .setCategory("workout")
                .setContentIntent(pi);
        return b.build();
    }

    void updateNote() {
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (nm != null) nm.notify(NOTE_ID, buildNote());
    }
}
