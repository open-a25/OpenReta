#!/bin/bash
set -e
cd "$(dirname "$0")"
SDK=/usr/lib/android-sdk
JAR=$SDK/platforms/android-23/android.jar
BT=$SDK/build-tools/debian
rm -rf build && mkdir -p build/gen build/classes build/dex
aapt package -f -m -J build/gen -M AndroidManifest.xml -S res -I $JAR
javac -nowarn -source 8 -target 8 -bootclasspath $JAR -classpath $JAR -d build/classes $(find src build/gen -name '*.java') 2>&1 | grep -v "warning: \[options\]" || true
ls build/classes/io/github/openreta/MainActivity.class build/classes/io/github/openreta/RunService.class build/classes/io/github/openreta/BootReceiver.class >/dev/null
java -jar $BT/lib/dx.jar --dex --min-sdk-version=26 --output=build/dex/classes.dex build/classes 2>/dev/null || $BT/dx --dex --output=build/dex/classes.dex build/classes
aapt package -f -M AndroidManifest.xml -S res -A assets -I $JAR -F build/unsigned.apk
python3 patch_manifest.py build/unsigned.apk
(cd build/dex && aapt add ../unsigned.apk classes.dex >/dev/null)
zipalign -f -p 4 build/unsigned.apk build/aligned.apk
# Signierschlüssel: release.jks und keystore.pass gehören NIE ins Repository (siehe .gitignore).
# Fehlen beide, wird ein eigener Schlüssel mit zufälligem Passwort angelegt.
[ -f keystore.pass ] || python3 -c "import secrets;print(secrets.token_urlsafe(18))" > keystore.pass
KS_PASS=$(cat keystore.pass)
if [ ! -f release.jks ]; then
  keytool -genkeypair -keystore release.jks -storepass "$KS_PASS" -keypass "$KS_PASS" -alias openreta -keyalg RSA -keysize 3072 -validity 10000 -dname "CN=OpenReta" >/dev/null 2>&1
fi
apksigner sign --ks release.jks --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" --ks-key-alias openreta --out build/OpenReta.apk build/aligned.apk
apksigner verify --print-certs build/OpenReta.apk | head -2
ls -la build/OpenReta.apk
