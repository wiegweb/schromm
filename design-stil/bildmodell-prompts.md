# Schrom: Prompts für illustrierte Grafiken

Ziel: detailliert, aber gezeichnet statt fotografiert. Alle Bilder im gleichen Stil, damit sie zusammenpassen.

## Stil-Block (an jeden Prompt anhängen)

> Detailed vector illustration in the style of a vintage 1950s German beer label and screen print. Clean confident outlines, flat color areas with subtle paper grain and light halftone shading, no photorealism, no 3D render, no lens effects. Limited palette: carmine red #b3121f, dark red #7d0b14, warm cream #f4e7cc, ink navy #2a3170, beer gold #f2b632, pale glass grey #c9d4d8. Centered, front view, generous margin, isolated on a flat pure green #00ff00 background, no shadow on the background, no text unless specified.

## 1. Deckel (je Teamfarbe einmal, leer)

> A round cardboard beer coaster seen from directly above. Cream paper with slightly worn deckled edge, a printed double ring border in {carmine red #b3121f | violet #5b3c8f | bottle green #2f6b45}, two overlapping faint brown ring stains from glasses. Empty center, no tally marks, no logo. + Stil-Block

Die Striche (Schrööm) setzt die App weiter selbst darauf, damit alle drei Farben gleich aussehen.

## 2. Schrööm (optional, falls gezeichnet statt übertragen)

> Transparent overlay: hand-drawn tally marks with a navy ballpoint pen, drawn as a confident illustration with tapered strokes. Two groups: four vertical strokes crossed by one diagonal, then the same again (10 marks total). Arranged for a 300×300 square, marks in the middle area only. + Stil-Block

## 3. Kölschglas, 10 Füllstände

> A sheet of 10 identical tall straight cylindrical Kölsch glasses (Stange, 0.2 l) in one row, evenly spaced, same size and position. From left to right the beer level drops in equal steps: first glass full with a thick white foam crown above the rim, last glass empty with only a few foam traces at the bottom. Each glass has a small red oval label with a cream city skyline silhouette, no letters. Golden beer with a few drawn bubbles, glass shown with two simple white highlight stripes. + Stil-Block

## 4. Kamelle

> A single wrapped hard candy seen from the front: round cream candy with six red spiral stripes, twisted red wrapper ends with a cream edge stripe and a few fold lines, small white highlight. + Stil-Block

## 5. Logo

> Oval badge logo: cream outer rim with a thin gold line, carmine red field, a cream silhouette of the Cologne skyline on top (two-spired gothic cathedral, TV tower, arched railway bridge), and below a cream inner oval line. The word "Schrom" in a bold retro brush script with a dark red outline. + Stil-Block (Text hier erlaubt)

Hinweis: Den Schriftzug am besten danach prüfen; Bildmodelle verschreiben Wörter oft. Notfalls ohne Text erzeugen und den Schriftzug in der App setzen.

## Weiterverarbeitung

Grüner Hintergrund wird wie bisher freigestellt. Glas-Sheet in 10 Einzelbilder schneiden (`glas-0` voll bis `glas-9` leer), Deckel als `deckel-rot-0`, `deckel-lila-0`, `deckel-gruen-0`.
