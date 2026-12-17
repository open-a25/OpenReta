# OpenReta

**Free, open-source tracker for injections, food, training and body. By users, for users.**
No account, no server, no ads, no tracking. Everything stays on your device.

🇩🇪 [Deutsche Version weiter unten](#deutsch)

[![Support OpenReta on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A5X32CL8GO)

OpenReta is and stays free. If it helps you, you can buy me a coffee. Completely voluntary, there are no extra features for supporters.

> ⚠️ **Not medical advice.** OpenReta is a diary app. It is not a medical device and gives no dose recommendations. Values like "amount in the body" or calories are estimates from simple models, not measurements. Retatrutide is not an approved drug. For adults (18+) only. Talk to a doctor.

## Get the app

| Platform | How |
|---|---|
| **Android** | Download `OpenReta-x.y.apk` from [Releases](../../releases), open it and allow "install unknown apps" for your browser or file manager. |
| **Web app** (any phone or computer) | Open **https://open-a25.github.io/OpenReta/** in your browser. On iPhone: Share, then "Add to Home Screen". On Android: menu, then "Install app". |
| **iPhone app** | Coming later. Until then use the web app from your home screen. |

Updates on Android: from version 1.12 the app shows a banner when a new version is on GitHub and installs it with one tap (Android asks once for permission). Your data stays. Older versions: download the new APK and install it over the old one.

## Features

- **Injections:** log doses, injection-site map, reminders, estimated level curve, vials and pens with remaining amount, one dose split across an old and a new vial, skipped doses and breaks
- **Compounds and peptides:** Retatrutide, Tirzepatide, Semaglutide, Cagrilintide, Mazdutide, Survodutide, Tesamorelin, CJC-1295, Ipamorelin, BPC-157, TB-500, Wolverine, GHK-Cu and more, picked as little vials with search, plus your own. A level curve only where a reliable half-life is known (or you enter one)
- **Reta calculator:** any vial size (type the mg yourself), BAC water and units, drawn on your syringe size (30, 50 or 100 U), with a warning if a dose doesn't fit
- **Metric or imperial** (lb, in, mi, °F), chosen at the start next to the language. You can skip name, weight and goal at the start
- **Food:** photo, barcode (Open Food Facts), chat, or paste an answer from any AI (ChatGPT, Claude …), macros and protein goal
- **Training:** strength plans by muscle group with starting weights and progression, "machine taken" with alternatives, GPS running with elevation, optional map (OpenStreetMap), running goals, weekly/monthly/yearly stats and progress charts, other sports, steps from Health
- **Body:** weight, body fat, muscle, circumferences, BMI, weight-loss pace with lean-mass warning, monthly progress photos
- **Daily check-in** with symptoms and streak, plus "Your patterns": on which days after the injection and after dose increases you had symptoms (your own data only, no medical assessment)
- **Several people on one phone**, for example sharing a vial: each person has their own injections, level, weight, food and training, vials are shared
- Calendar, beginner's guide with animations
- **Progress report as PDF** to take to your doctor, CSV export, backup to Google Drive or iCloud Drive
- **Health Connect** (Android) and Apple Health
- Languages: German, English, French, Spanish, Darija (Latin letters) (more welcome, see below)

AI features (food photo, chat) are optional and use **your own** API key, which stays on your device: **Google Gemini** (free up to a daily limit, key from [Google AI Studio](https://aistudio.google.com/apikey)), **OpenAI** or **Anthropic Claude** (both paid, usually a few cents a month). Note: on Gemini's free tier Google may use your inputs to improve its products. Without a key you can paste answers from any AI app.

## Privacy

There is no OpenReta server. Data is stored only on your device (Android app) or in your browser (web app). Only if you use them: your own API key sends text or photos to Google (Gemini), OpenAI or Anthropic (Claude), barcode lookups go to Open Food Facts, the optional run map loads tiles from OpenStreetMap, cloud backup writes a file to your own Google Drive or iCloud Drive.

In the web app, data lives in the browser. Back up regularly (Settings, Back up) and add the app to your home screen, otherwise some browsers may clear it.

## Build from source

Requirements: Python 3, Node.js, and for Android `aapt`, `javac` (Java 8+), `dx`/`d8`, `zipalign`, `apksigner` (e.g. Debian/Ubuntu packages `android-sdk`, `android-sdk-platform-23`).

```bash
cd i18n && npm install && cd ..
python3 web/assemble.py          # builds the web app into assets/www and docs/
bash build.sh                    # builds build/OpenReta.apk
```

`build.sh` creates your own signing key (`release.jks`, `keystore.pass`) on first run. Never commit them.

Project layout:

```
web/        app source (plain JavaScript, split into parts) and head.html
i18n/       build-time translation: dict/<lang>.json maps German strings to the target language
vendor/     Lucide icons, ZXing, jsPDF, Nunito font
src/, res/  Android wrapper (WebView + Health Connect, GPS, reminders, backup)
docs/       built web app for GitHub Pages
```

## Translations

The app is written in German. `i18n/dict/en.json` maps every German string to English. To add a language:

1. Copy `i18n/dict/en.json` to `i18n/dict/<code>.json` (e.g. `fr.json`) and translate the values. Keep `{n}` placeholders, leading and trailing spaces and punctuation.
2. Add the language to `LANGS` in `web/p3_sheets.js` if it isn't there yet.
3. Run `python3 web/assemble.py` and check the app.

Pull requests with corrections are very welcome, especially from native speakers.

## License

[GPL-3.0](LICENSE). You may use, change and share it, but derived apps must stay open source.

Third-party: Lucide icons (ISC), Nunito font (SIL OFL 1.1), ZXing (Apache 2.0), jsPDF (MIT), product data from Open Food Facts (ODbL). Beginner's guide content summarised from the 2026 Beginner's Guide of the r/Retatrutide community and the studies cited there.

---

<a name="deutsch"></a>

# OpenReta (Deutsch)

**Kostenloser Open-Source-Tracker für Injektionen, Ernährung, Training und Körper. Vom Nutzer für Nutzer.**
Kein Konto, kein Server, keine Werbung, kein Tracking. Alles bleibt auf deinem Gerät.

[![OpenReta auf Ko-fi unterstützen](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A5X32CL8GO)

OpenReta ist und bleibt kostenlos. Wenn dir die App hilft, kannst du mir einen Kaffee ausgeben. Ganz freiwillig, Unterstützer bekommen keine Extra-Funktionen.

> ⚠️ **Keine medizinische Beratung.** OpenReta ist ein Tagebuch, kein Medizinprodukt, und gibt keine Dosisempfehlungen. Werte wie „Menge im Körper“ oder Kalorien sind Schätzungen. Retatrutide ist nicht zugelassen. Nur für Erwachsene ab 18. Sprich mit einer Ärztin oder einem Arzt.

## So bekommst du die App

- **Android:** `OpenReta-x.y.apk` unter [Releases](../../releases) laden, öffnen und „Unbekannte Apps installieren“ für Browser oder Dateimanager erlauben. Ab Version 1.12 meldet die App neue Versionen selbst und installiert sie auf Knopfdruck (Android fragt einmalig nach der Erlaubnis). Die Daten bleiben.
- **Web-App:** **https://open-a25.github.io/OpenReta/** öffnen. iPhone: Teilen, „Zum Home-Bildschirm“. Android: Menü, „App installieren“.
- **iPhone-App:** kommt später, bis dahin die Web-App nutzen.

## Datenschutz

Es gibt keinen OpenReta-Server. Die Daten liegen nur auf deinem Gerät bzw. in deinem Browser. Nur wenn du es nutzt: Dein eigener API-Schlüssel schickt Text oder Fotos an Google (Gemini, kostenlos bis zu einem Tageslimit), OpenAI oder Anthropic (Claude), die Barcode-Suche fragt Open Food Facts, die optionale Laufkarte lädt Kartenbilder von OpenStreetMap, die Cloud-Sicherung legt eine Datei in deinem eigenen Google Drive oder iCloud Drive ab.

## Mitmachen

Fehler melden und Ideen unter [Issues](../../issues). Übersetzungen siehe oben unter „Translations“.

Lizenz: [GPL-3.0](LICENSE).
