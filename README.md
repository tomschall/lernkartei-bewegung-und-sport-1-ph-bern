# Bewegung und Sport 1: Lernmaterial

Lernkartei und Lernskript zum Modul «Bewegung und Sport 1» der PHBern. Läuft ohne Login im Browser.

**[Lernmaterial öffnen](https://tomschall.github.io/lernkartei-bewegung-und-sport-1-ph-bern/)**

- [Lernkartei](https://tomschall.github.io/lernkartei-bewegung-und-sport-1-ph-bern/lernkartei/): Karten mit Wiederholsystem, Paare finden, Prüfungssimulation
- [Anleitung](https://tomschall.github.io/lernkartei-bewegung-und-sport-1-ph-bern/anleitung/): so funktioniert die Kartei, mit einer Karte zum Ausprobieren
- [Lernskript](https://tomschall.github.io/lernkartei-bewegung-und-sport-1-ph-bern/lernskript/): alle Vorlesungen in Klartext, mit Merkhilfen und Selbsttests
- [Lernskript als PDF](https://tomschall.github.io/lernkartei-bewegung-und-sport-1-ph-bern/lernskript/aha-lernskript.pdf) zum Drucken

## Tipps

### Auf dem iPhone als App

1. Die Lernkartei in Safari öffnen.
2. Auf Teilen tippen und «Zum Home-Bildschirm» wählen.
3. Danach immer über dieses Symbol lernen. In Safari selbst kann der Lernstand verschwinden, wenn die Seite länger nicht besucht wird.

Das Symbol hat einen eigenen Lernstand. Lege es deshalb an, bevor du mit Lernen beginnst.

### Auf dem Mac

In Safari unter Ablage «Zum Dock hinzufügen» wählen. In der Kartei dreht die Leertaste die Karte um, und die Tasten 1, 2 und 3 bewerten sie.

### Lernen mit der Kartei

- Lieber jeden Tag eine kurze Runde als einmal pro Woche eine lange. Pro Tag kommen höchstens 10 neue Karten dazu.
- Die Antwort zuerst laut sagen, dann umdrehen.
- «Nochmal» bringt die Karte in derselben Runde wieder, «Fast» am nächsten Tag, «Sitzt» nach 1, 3, 7 und dann alle 14 Tage.
- Auf jeder Antwort steht, in welchem Abschnitt des Skripts man nachlesen kann.

### Lernstand

Der Lernstand liegt nur im Browser des Geräts. iPhone und Mac gleichen sich nicht ab, also am besten ein Gerät für die Kartei nehmen. Wer die Browserdaten löscht, löscht auch den Lernstand.

### Farben

Der farbige Punkt oben rechts öffnet die Farbauswahl: sieben Farbwelten oder eine eigene Farbe, hell, dunkel oder automatisch, mit kräftigem oder ruhigem Hintergrund. Voreingestellt ist Lagune, hell oder dunkel wie das Gerät. Die Wahl gilt für alle Seiten. Das Papier im Lernskript bleibt immer hell.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `index.html` | Startseite |
| `lernkartei/` | Kartei mit allen Karten in `index.html` |
| `anleitung/` | Anleitung zur Kartei |
| `lernskript/` | Skript als Webseite und PDF |
| `design/` | Farben, Leiste, Schrift und Paul, der Langhaardackelbot, für alle Seiten |

Es gibt keinen Build. Nach Änderungen an CSS oder JS vor dem Commit `python3 design/stempeln.py` ausführen, sonst mischen Browser neue Seiten mit alten Dateien aus dem Zwischenspeicher. Jeder Push auf `main` veröffentlicht die Seite über GitHub Pages. Lokal ansehen: `python3 -m http.server` im Projektordner starten und `http://localhost:8000` öffnen.

Neue Karten immer am Ende eines Kapitels anfügen, sonst passt der gespeicherte Lernstand nicht mehr zu den Karten.

Die Schrift Inter steht unter der [SIL Open Font License](design/inter-LICENSE.txt).
