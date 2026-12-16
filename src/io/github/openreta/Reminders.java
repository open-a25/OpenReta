package io.github.openreta;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import java.lang.reflect.Constructor;
import java.lang.reflect.Method;
import java.util.Map;

/** Erinnerungen über AlarmManager, gespeichert, damit sie einen Neustart überstehen. */
final class Reminders {
    static final String CHANNEL = "erinnerungen";
    private static final String PREFS = "reminders";
    private static final int FLAG_IMMUTABLE = 0x04000000;

    private Reminders() {
    }

    static void store(Context c, int id, long at, String title, String text) {
        c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .putString(String.valueOf(id), at + "\u0001" + title + "\u0001" + text)
                .apply();
    }

    private static PendingIntent intentFor(Context c, int id, String title, String text) {
        Intent i = new Intent(c, ReminderReceiver.class);
        i.putExtra("id", id);
        i.putExtra("title", title);
        i.putExtra("text", text);
        return PendingIntent.getBroadcast(c, id, i, PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE);
    }

    static void schedule(Context c, int id, long at, String title, String text) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        PendingIntent pi = intentFor(c, id, title, text);
        am.cancel(pi);
        if (at <= System.currentTimeMillis()) return;
        boolean exact = true;
        if (Build.VERSION.SDK_INT >= 31) {
            try {
                Method m = AlarmManager.class.getMethod("canScheduleExactAlarms");
                exact = (Boolean) m.invoke(am);
            } catch (Throwable t) {
                exact = false;
            }
        }
        try {
            if (exact) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            } else {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            }
        } catch (SecurityException e) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
        }
    }

    static void cancel(Context c, int id) {
        c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().remove(String.valueOf(id)).apply();
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(intentFor(c, id, "", ""));
    }

    static void restoreAll(Context c) {
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        for (Map.Entry<String, ?> e : p.getAll().entrySet()) {
            try {
                String[] parts = String.valueOf(e.getValue()).split("\u0001", -1);
                schedule(c, Integer.parseInt(e.getKey()), Long.parseLong(parts[0]), parts[1], parts[2]);
            } catch (Exception ignored) {
            }
        }
    }

    static void ensureChannel(Context c) {
        try {
            NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            Class<?> channelClass = Class.forName("android.app.NotificationChannel");
            Constructor<?> ctor = channelClass.getConstructor(String.class, CharSequence.class, int.class);
            Object channel = ctor.newInstance(CHANNEL, "Erinnerungen", 4 /* IMPORTANCE_HIGH */);
            channelClass.getMethod("enableVibration", boolean.class).invoke(channel, true);
            NotificationManager.class.getMethod("createNotificationChannel", channelClass).invoke(nm, channel);
        } catch (Throwable ignored) {
        }
    }

    static void show(Context c, int id, String title, String text) {
        ensureChannel(c);
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        Notification.Builder b;
        try {
            Constructor<Notification.Builder> ctor = Notification.Builder.class.getConstructor(Context.class, String.class);
            b = ctor.newInstance(c, CHANNEL);
        } catch (Throwable t) {
            b = new Notification.Builder(c);
        }
        Intent open = new Intent(c, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, 1000 + id, open, PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE);
        b.setSmallIcon(R.drawable.ic_stat)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setAutoCancel(true)
                .setColor(0xFF6166F5)
                .setCategory(Notification.CATEGORY_REMINDER)
                .setContentIntent(pi);
        nm.notify(id, b.build());
    }
}
