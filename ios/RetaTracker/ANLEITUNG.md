# OpenReta fürs iPhone

Dieselbe App wie die Android-Version, in einer iPhone-Hülle. Dazu kommen Apple Health (in beide Richtungen) und GPS für Läufe.

## Weg 1: SideStore (empfohlen, ohne Xcode, erneuert sich selbst)

Mit einer kostenlosen Apple-ID laufen selbst installierte Apps 7 Tage. SideStore erneuert sie im Hintergrund, du musst nichts mehr anschließen.

1. SideStore einmalig installieren: Anleitung auf https://sidestore.io (Programm „iloader“ auf dem Computer, App „LocalDevVPN“ auf dem iPhone).
2. In SideStore unter „Quellen“ auf „+“ tippen und diese Adresse eintragen:
   `https://open-a25.github.io/OpenReta/sidestore.json`
3. OpenReta in der Quelle antippen und installieren. Neue Versionen erscheinen dort automatisch als Update.
4. Alternativ die Datei `OpenReta-X.YY.ipa` aus den GitHub-Releases laden und in SideStore unter „Meine Apps“ mit „+“ öffnen.
5. Damit die Erneuerung von allein läuft: in den iPhone-Einstellungen die Hintergrundaktualisierung für SideStore anlassen und den Kurzbefehl zur automatischen Erneuerung aus der SideStore-Anleitung einrichten.

## Weg 2: Selbst mit Xcode bauen

1. In Xcode: Menü Xcode > Settings > Accounts > „+“ > Apple-ID hinzufügen. Eine kostenlose Apple-ID reicht.
2. `RetaTracker.xcodeproj` öffnen, links auf „RetaTracker“ > „Signing & Capabilities“ > bei „Team“ deine Apple-ID wählen.
   Meldet Xcode, die Bundle-ID sei vergeben, hänge etwas an, z. B. `io.github.openreta.meins`.
3. iPhone per Kabel verbinden, als Ziel wählen und auf ▶ klicken. Beim ersten Mal auf dem iPhone den Entwicklermodus einschalten und unter Einstellungen > Allgemein > VPN & Geräteverwaltung der Apple-ID vertrauen.
4. So installiert läuft die App ebenfalls 7 Tage und wird **nicht** von SideStore erneuert. Für den Alltag ist Weg 1 bequemer.

## Gut zu wissen

- Health: In der App unter Einstellungen > Apple Health auf „Verbinden“ tippen. Freigaben änderst du später in der Health-App unter Teilen > Apps > OpenReta.
- OpenReta liest Gewicht, Körperfett, Bauchumfang, Schritte, Mahlzeiten aus anderen Apps und Trainings der Apple Watch. Es schreibt Gewicht, Körperfett, Mahlzeiten, Krafttrainings und Läufe.
- GPS-Läufe laufen auch bei ausgeschaltetem Display weiter (blauer Balken oben).
- Daten aus der Web-App mitnehmen: dort Einstellungen > Sichern, Datei in iCloud Drive ablegen und in der iPhone-App laden.
