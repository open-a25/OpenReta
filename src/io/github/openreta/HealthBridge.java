package io.github.openreta;

import android.content.Context;
import android.content.pm.PackageManager;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

import java.lang.reflect.Constructor;
import java.lang.reflect.InvocationHandler;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.lang.reflect.Proxy;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executor;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

/**
 * Health Connect über die System-Schnittstelle ab Android 14 (android.health.connect).
 * Die App wird gegen eine ältere Android-Version gebaut, deshalb läuft alles über Reflection.
 */
final class HealthBridge {
    private static final String HC = "android.health.connect.";
    private static final String DT = HC + "datatypes.";
    static final String[] PERMISSIONS = {
            "android.permission.health.READ_WEIGHT",
            "android.permission.health.WRITE_WEIGHT",
            "android.permission.health.READ_BODY_FAT",
            "android.permission.health.WRITE_BODY_FAT",
            "android.permission.health.WRITE_NUTRITION",
            "android.permission.health.WRITE_EXERCISE",
            "android.permission.health.WRITE_DISTANCE",
            "android.permission.health.WRITE_ACTIVE_CALORIES_BURNED",
            "android.permission.health.READ_STEPS"
    };

    private final Context context;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private final ExecutorService callbacks = Executors.newCachedThreadPool();

    HealthBridge(Context context) {
        this.context = context.getApplicationContext();
    }

    // ---------- Status ----------

    Object manager() {
        if (Build.VERSION.SDK_INT < 34) return null;
        try {
            return context.getSystemService(Class.forName(HC + "HealthConnectManager"));
        } catch (Throwable t) {
            return null;
        }
    }

    JSONObject status() {
        JSONObject o = new JSONObject();
        try {
            boolean available = manager() != null;
            o.put("available", available);
            o.put("sdk", Build.VERSION.SDK_INT);
            JSONArray granted = new JSONArray();
            if (available) {
                for (String p : PERMISSIONS) {
                    if (context.checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED) {
                        granted.put(p.substring(p.lastIndexOf('.') + 1));
                    }
                }
            }
            o.put("granted", granted);
        } catch (Exception ignored) {
        }
        return o;
    }

    private boolean has(String shortName) {
        return context.checkSelfPermission("android.permission.health." + shortName) == PackageManager.PERMISSION_GRANTED;
    }

    // ---------- Reflection-Helfer ----------

    private static Object instant(long ms) throws Exception {
        return Class.forName("java.time.Instant").getMethod("ofEpochMilli", long.class).invoke(null, ms);
    }

    private static long millis(Object instant) throws Exception {
        return (Long) instant.getClass().getMethod("toEpochMilli").invoke(instant);
    }

    private static Object unit(String cls, String factory, double value) throws Exception {
        return Class.forName(DT + "units." + cls).getMethod(factory, double.class).invoke(null, value);
    }

    private static Object metadata(String clientId) throws Exception {
        Class<?> b = Class.forName(DT + "Metadata$Builder");
        Object builder = b.getConstructor().newInstance();
        b.getMethod("setClientRecordId", String.class).invoke(builder, clientId);
        b.getMethod("setClientRecordVersion", long.class).invoke(builder, System.currentTimeMillis());
        try {
            b.getMethod("setRecordingMethod", int.class).invoke(builder, 3); // manuell eingetragen
        } catch (Throwable ignored) {
        }
        return b.getMethod("build").invoke(builder);
    }

    private static boolean fits(Class<?>[] types, Object[] args) {
        if (types.length != args.length) return false;
        for (int i = 0; i < types.length; i++) {
            Object a = args[i];
            if (types[i] == int.class) {
                if (!(a instanceof Integer)) return false;
            } else if (types[i] == long.class) {
                if (!(a instanceof Long)) return false;
            } else if (types[i] == double.class) {
                if (!(a instanceof Double)) return false;
            } else if (a != null && !types[i].isInstance(a)) {
                return false;
            }
        }
        return true;
    }

    private static Object builder(String recordClass, Object... args) throws Exception {
        Class<?> b = Class.forName(DT + recordClass + "$Builder");
        for (Constructor<?> c : b.getConstructors()) {
            if (fits(c.getParameterTypes(), args)) return c.newInstance(args);
        }
        throw new NoSuchMethodException(recordClass + ".Builder");
    }

    private static Object call(Object target, String name, Object... args) throws Exception {
        for (Method m : target.getClass().getMethods()) {
            if (m.getName().equals(name) && fits(m.getParameterTypes(), args)) {
                try {
                    return m.invoke(target, args);
                } catch (InvocationTargetException e) {
                    Throwable cause = e.getCause();
                    if (cause instanceof Exception) throw (Exception) cause;
                    throw e;
                }
            }
        }
        throw new NoSuchMethodException(name);
    }

    private static void tryCall(Object target, String name, Object... args) {
        try {
            call(target, name, args);
        } catch (Throwable ignored) {
        }
    }

    private static int constant(String cls, String field, int fallback) {
        try {
            return Class.forName(DT + cls).getField(field).getInt(null);
        } catch (Throwable t) {
            return fallback;
        }
    }

    /** Ruft eine asynchrone Methode mit OutcomeReceiver auf und wartet auf das Ergebnis. */
    private Object await(Object target, String name, Object firstArg) throws Exception {
        final Object[] result = new Object[1];
        final Throwable[] error = new Throwable[1];
        final CountDownLatch latch = new CountDownLatch(1);
        Class<?> receiverClass = Class.forName("android.os.OutcomeReceiver");
        Object receiver = Proxy.newProxyInstance(receiverClass.getClassLoader(), new Class<?>[]{receiverClass}, new InvocationHandler() {
            @Override
            public Object invoke(Object proxy, Method method, Object[] a) {
                String n = method.getName();
                if ("onResult".equals(n)) {
                    result[0] = a == null || a.length == 0 ? null : a[0];
                    latch.countDown();
                } else if ("onError".equals(n)) {
                    error[0] = a != null && a.length > 0 && a[0] instanceof Throwable ? (Throwable) a[0] : new Exception("Health Connect Fehler");
                    latch.countDown();
                } else if ("hashCode".equals(n)) {
                    return System.identityHashCode(proxy);
                } else if ("equals".equals(n)) {
                    return proxy == a[0];
                } else if ("toString".equals(n)) {
                    return "RetaReceiver";
                }
                return null;
            }
        });
        Method method = null;
        for (Method m : target.getClass().getMethods()) {
            if (m.getName().equals(name) && m.getParameterTypes().length == 3) {
                method = m;
                break;
            }
        }
        if (method == null) throw new NoSuchMethodException(name);
        method.invoke(target, firstArg, (Executor) callbacks, receiver);
        if (!latch.await(60, TimeUnit.SECONDS)) throw new Exception("Health Connect antwortet nicht");
        if (error[0] != null) throw new Exception(String.valueOf(error[0].getMessage()));
        return result[0];
    }

    // ---------- Schreiben ----------

    /** Baut aus einem JSON-Eintrag der App die passenden Health-Connect-Datensätze. */
    private List<Object> records(JSONObject e) throws Exception {
        List<Object> list = new ArrayList<>();
        String type = e.getString("type");
        String id = e.getString("id");
        long t = e.getLong("t");
        if ("weight".equals(type)) {
            if (has("WRITE_WEIGHT") && e.has("kg")) {
                Object b = builder("WeightRecord", metadata("reta-w-" + id), instant(t), unit("Mass", "fromGrams", e.getDouble("kg") * 1000));
                list.add(call(b, "build"));
            }
            if (has("WRITE_BODY_FAT") && e.has("bf") && !e.isNull("bf")) {
                Object b = builder("BodyFatRecord", metadata("reta-bf-" + id), instant(t), unit("Percentage", "fromValue", e.getDouble("bf")));
                list.add(call(b, "build"));
            }
        } else if ("food".equals(type)) {
            if (has("WRITE_NUTRITION")) {
                Object b = builder("NutritionRecord", metadata("reta-n-" + id), instant(t), instant(t + 60000));
                tryCall(b, "setEnergy", unit("Energy", "fromCalories", e.optDouble("kcal", 0) * 1000));
                tryCall(b, "setProtein", unit("Mass", "fromGrams", e.optDouble("p", 0)));
                tryCall(b, "setTotalCarbohydrate", unit("Mass", "fromGrams", e.optDouble("c", 0)));
                tryCall(b, "setTotalFat", unit("Mass", "fromGrams", e.optDouble("f", 0)));
                tryCall(b, "setMealName", e.optString("name", "Mahlzeit"));
                tryCall(b, "setMealType", e.optInt("meal", 0));
                list.add(call(b, "build"));
            }
        } else if ("workout".equals(type) || "run".equals(type)) {
            long end = Math.max(e.optLong("end", t + 60000), t + 60000);
            if (has("WRITE_EXERCISE")) {
                int kind = "run".equals(type)
                        ? constant("ExerciseSessionType", "EXERCISE_SESSION_TYPE_RUNNING", 56)
                        : "other".equals(e.optString("sport"))
                        ? constant("ExerciseSessionType", "EXERCISE_SESSION_TYPE_OTHER_WORKOUT", 0)
                        : constant("ExerciseSessionType", "EXERCISE_SESSION_TYPE_STRENGTH_TRAINING", 70);
                Object b = builder("ExerciseSessionRecord", metadata("reta-x-" + id), instant(t), instant(end), kind);
                tryCall(b, "setTitle", (CharSequence) e.optString("title", "Training"));
                list.add(call(b, "build"));
            }
            if (has("WRITE_ACTIVE_CALORIES_BURNED") && e.optDouble("kcal", 0) > 0) {
                Object b = builder("ActiveCaloriesBurnedRecord", metadata("reta-k-" + id), instant(t), instant(end), unit("Energy", "fromCalories", e.getDouble("kcal") * 1000));
                list.add(call(b, "build"));
            }
            if ("run".equals(type) && has("WRITE_DISTANCE") && e.optDouble("km", 0) > 0) {
                Object b = builder("DistanceRecord", metadata("reta-d-" + id), instant(t), instant(end), unit("Length", "fromMeters", e.getDouble("km") * 1000));
                list.add(call(b, "build"));
            }
        }
        return list;
    }

    interface Done {
        void done(boolean ok, String message);
    }

    void write(final String json, final Done done) {
        worker.execute(new Runnable() {
            @Override
            public void run() {
                try {
                    Object m = manager();
                    if (m == null) throw new Exception("Health Connect nicht verfügbar");
                    JSONArray arr = json.trim().startsWith("[") ? new JSONArray(json) : new JSONArray().put(new JSONObject(json));
                    List<Object> all = new ArrayList<>();
                    for (int i = 0; i < arr.length(); i++) all.addAll(records(arr.getJSONObject(i)));
                    if (all.isEmpty()) {
                        done.done(true, "0");
                        return;
                    }
                    for (int i = 0; i < all.size(); i += 500) {
                        await(m, "insertRecords", new ArrayList<>(all.subList(i, Math.min(i + 500, all.size()))));
                    }
                    done.done(true, String.valueOf(all.size()));
                } catch (Throwable t) {
                    done.done(false, String.valueOf(t.getMessage()));
                }
            }
        });
    }

    /** Löscht die von der App geschriebenen Datensätze zu einem Eintrag. */
    void delete(final String type, final String id, final Done done) {
        worker.execute(new Runnable() {
            @Override
            public void run() {
                try {
                    Object m = manager();
                    if (m == null) throw new Exception("Health Connect nicht verfügbar");
                    Class<?> filterClass = Class.forName(HC + "RecordIdFilter");
                    Method from = filterClass.getMethod("fromClientRecordId", Class.class, String.class);
                    List<Object> filters = new ArrayList<>();
                    if ("weight".equals(type)) {
                        filters.add(from.invoke(null, Class.forName(DT + "WeightRecord"), "reta-w-" + id));
                        filters.add(from.invoke(null, Class.forName(DT + "BodyFatRecord"), "reta-bf-" + id));
                    } else if ("food".equals(type)) {
                        filters.add(from.invoke(null, Class.forName(DT + "NutritionRecord"), "reta-n-" + id));
                    } else {
                        filters.add(from.invoke(null, Class.forName(DT + "ExerciseSessionRecord"), "reta-x-" + id));
                        filters.add(from.invoke(null, Class.forName(DT + "ActiveCaloriesBurnedRecord"), "reta-k-" + id));
                        if ("run".equals(type)) filters.add(from.invoke(null, Class.forName(DT + "DistanceRecord"), "reta-d-" + id));
                    }
                    for (Object f : filters) {
                        try {
                            List<Object> one = new ArrayList<>();
                            one.add(f);
                            await(m, "deleteRecords", one);
                        } catch (Throwable ignored) {
                            // Datensatz gibt es dort nicht (mehr) oder keine Berechtigung
                        }
                    }
                    done.done(true, "");
                } catch (Throwable t) {
                    done.done(false, String.valueOf(t.getMessage()));
                }
            }
        });
    }

    // ---------- Lesen ----------

    private List<?> readAll(Object m, String recordClass, long since) throws Exception {
        Object range = call(call(call(Class.forName(HC + "TimeInstantRangeFilter$Builder").getConstructor().newInstance(),
                "setStartTime", instant(since)), "setEndTime", instant(System.currentTimeMillis() + 3600000L)), "build");
        Class<?> rb = Class.forName(HC + "ReadRecordsRequestUsingFilters$Builder");
        Object req = rb.getConstructor(Class.class).newInstance(Class.forName(DT + recordClass));
        req = call(req, "setTimeRangeFilter", range);
        tryCall(req, "setPageSize", 5000);
        req = call(req, "build");
        Object response = await(m, "readRecords", req);
        return (List<?>) call(response, "getRecords");
    }

    /** Schritte je Kalendertag über die Aggregation von Health Connect, die doppelte Quellen (Handy und Uhr) selbst bereinigt. */
    private JSONArray readSteps(Object m, long since) throws Exception {
        Object type = Class.forName(DT + "StepsRecord").getField("STEPS_COUNT_TOTAL").get(null);
        Class<?> filterBase = Class.forName(HC + "TimeRangeFilter");
        Class<?> ab = Class.forName(HC + "AggregateRecordsRequest$Builder");
        long now = System.currentTimeMillis();
        java.util.Calendar c = java.util.Calendar.getInstance();
        c.setTimeInMillis(Math.max(since, now - 30L * 86400000L));
        c.set(java.util.Calendar.HOUR_OF_DAY, 0);
        c.set(java.util.Calendar.MINUTE, 0);
        c.set(java.util.Calendar.SECOND, 0);
        c.set(java.util.Calendar.MILLISECOND, 0);
        JSONArray out = new JSONArray();
        while (c.getTimeInMillis() <= now) {
            long start = c.getTimeInMillis();
            c.add(java.util.Calendar.DAY_OF_MONTH, 1);
            long end = Math.min(c.getTimeInMillis(), now);
            Object range = call(call(call(Class.forName(HC + "TimeInstantRangeFilter$Builder").getConstructor().newInstance(),
                    "setStartTime", instant(start)), "setEndTime", instant(end)), "build");
            Object b = ab.getConstructor(filterBase).newInstance(range);
            b = call(b, "addAggregationType", type);
            Object resp = await(m, "aggregate", call(b, "build"));
            Object v = call(resp, "get", type);
            long n = v instanceof Number ? ((Number) v).longValue() : 0L;
            JSONObject o = new JSONObject();
            o.put("t", start);
            o.put("n", n);
            out.put(o);
        }
        return out;
    }

    private static JSONObject describe(Object record) throws Exception {
        JSONObject o = new JSONObject();
        Object meta = call(record, "getMetadata");
        o.put("id", String.valueOf(call(meta, "getId")));
        String pkg = "";
        try {
            pkg = String.valueOf(call(call(meta, "getDataOrigin"), "getPackageName"));
        } catch (Throwable ignored) {
        }
        o.put("pkg", pkg);
        o.put("t", millis(call(record, "getTime")));
        return o;
    }

    void read(final long since, final Done done) {
        worker.execute(new Runnable() {
            @Override
            public void run() {
                try {
                    Object m = manager();
                    if (m == null) throw new Exception("Health Connect nicht verfügbar");
                    JSONObject out = new JSONObject();
                    JSONArray weights = new JSONArray();
                    JSONArray fat = new JSONArray();
                    if (has("READ_WEIGHT")) {
                        for (Object r : readAll(m, "WeightRecord", since)) {
                            JSONObject o = describe(r);
                            o.put("kg", ((Double) call(call(r, "getWeight"), "getInGrams")) / 1000.0);
                            weights.put(o);
                        }
                    }
                    if (has("READ_BODY_FAT")) {
                        for (Object r : readAll(m, "BodyFatRecord", since)) {
                            JSONObject o = describe(r);
                            o.put("bf", (Double) call(call(r, "getPercentage"), "getValue"));
                            fat.put(o);
                        }
                    }
                    out.put("weights", weights);
                    out.put("fat", fat);
                    if (has("READ_STEPS")) {
                        try {
                            out.put("steps", readSteps(m, since));
                        } catch (Throwable t) {
                            out.put("stepsErr", String.valueOf(t.getMessage()));
                        }
                    }
                    out.put("self", context.getPackageName());
                    done.done(true, out.toString());
                } catch (Throwable t) {
                    done.done(false, String.valueOf(t.getMessage()));
                }
            }
        });
    }
}
