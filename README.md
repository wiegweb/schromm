# Schrööm

Kölsche Tön & Schrööm

Kölsches Musikspiel für 1 bis 6 Teams. Jedes Team hat einen Bierdeckel: Team 1 rot, Team 2 lila, Team 3 grün (danach im Wechsel). Jeder Treffer ist ein Schrööm (Strich). Wer zuerst 10 Schrööm hat, gewinnt.

Statische Website: alles liegt in `index.html` plus Grafiken in `img/`.

## Spielarten

| Spielart | Steht da | Raten | Schrööm pro Song |
| --- | --- | --- | --- |
| Klassisch | nichts | Jahr, Interpret, Titel | bis 3 |
| Song erkennen | nichts | Interpret, Titel | bis 2 |
| Titel raten | Interpret | Titel | 1 |
| Interpret raten | Titel | Interpret | 1 |
| Nur das Jahr | Interpret, Titel | Jahr | 1 |
| Mix | wechselt zwischen Klassisch, Titel raten, Interpret raten | | |

Den Zeitstrahl gibt es nur, wenn das Jahr geraten wird. Die Startkarte zählt nicht.

## Kamelle und Hör-Uhr

Neben den Play-Knöpfen steht ein Kölsch, darüber laufen die Sekunden mit. Es leert sich bis zur Kamelle-Grenze: 10 Sekunden bei einer geforderten Antwort, 15 Sekunden bei zwei, 25 Sekunden bei drei (Klassisch, Mix-Runden mit Zeitstrahl). Bei „Nur das Jahr“ 5 Sekunden, je weitere Karte im Zeitstrahl 1 Sekunde mehr, höchstens 10.

- Unter der Karte steht die Anleitung zur Spielart, darunter dezent die Kamelle-Regel.
- Antwort rufen und **„Han ich jesaat!“** tippen. Der Song läuft weiter. Bei „Nur das Jahr“ zählt das Tippen auf die Lücke.
- Darunter: **Song überspringen** für 2 Kamelle; der Knopf zeigt die gesammelten Kamelle des Teams und ist bei weniger als 2 ausgegraut. Nach „Han ich jesaat!“ wird daraus **Aufdecken**, bei Spielarten mit Zeitstrahl der Hinweis zum Einordnen.
- Fertig, bevor das Kölsch leer ist, und **alles** richtig: 1 Kamelle.

## Grafiken

Alle Grafiken sind illustriert im gleichen Stil und stammen vom Bildmodell (freigestellt). Die Deckel entstehen aus den leeren Vorlagen in `design-stil/vorlagen/` plus gezeichneten Schrööm: `node design-stil/export.js`.

| Datei | Inhalt |
| --- | --- |
| `img/deckel-rot-0.webp` … `deckel-rot-10.webp` | roter Deckel mit 0 bis 10 Schrööm |
| `img/deckel-lila-*.webp`, `img/deckel-gruen-*.webp` | lila und grüner Deckel |
| `img/glas-0.webp` … `glas-9.webp` | Kölschstange von voll bis leer |
| `img/kamelle.webp` | Kamell |
| `img/logo.webp`, `logo-klein.webp`, `favicon.png`, `apple-touch-icon.png` | Logo und Icons |

## Speicher

Eigener Bereich `sr_`. Songliste und Einstellungen werden beim ersten Start einmalig aus Trömmelche übernommen (gleiche Origin auf GitHub Pages), Spotify-Anmeldungen nicht.

## Veröffentlichen

Settings → Pages → Branch `main`, Ordner `/ (root)`. Für Spotify die neue Pages-Adresse als Redirect URI eintragen.

## Prüfungen

`node tests/game.test.cjs`
