# N64-Abzweigungen in Quiz Kart | Mini Nonen

## Umfang
- Yoshi Valley: Hauptlinie plus Schlucht links, südlicher Bogen und hoher Umweg. Das sind die drei Alternativen zu der bisherigen Hauptlinie.
- Koopa Troopa Beach: zwei fahrbare Abzweigungen von der Hauptlinie. Die frühere Abzweigung ist die Höhlenrampe mit einem Turbo-Pad vor dem Absprung; die spätere Abzweigung führt flach über den Strand.
- Orientierung: die öffentlich dokumentierten vier Yoshi-Valley-Rennpfade und zwei Koopa-Troopa-Beach-Rennpfade aus dem MK64-Decompilation-Projekt (`courses/*/course_data.c`, `TrackPathPoint`). Die Linien wurden in Quiz Karts bereits angepasste Streckengeometrie übertragen und geglättet. Kein Import von Nintendo-Texturen, -Modellen oder -Musik in diesen Branch.
- Andere Kursdateien enthalten keine zusätzlichen Rennpfad-Arrays. Kein Glitch-, Schloss-, Zugtunnel- oder sonstiger Exkurs in die Rundenwertung aufgenommen. Die Höhlenrampe ist ein fahrbarer Sprung und hat zwei visuelle Felsportale oberhalb der Fahrspur.

## Laufzeit
- Neue `quizkart-n64-branches-data.js` enthält die Kurskontrollpunkte/Start- und Endpositionen. `quizkart-branch-routes.js` kombiniert diese mit der Hauptspur, rechnet gleichmässige Rennspurpunkte und verhindert, dass die Fahrzeuge an einer Kreuzung zufällig in einen anderen Höhenlevel fallen. Ein Einfädeln ist nur in den beiden Mündungsbereichen möglich, wenn Fahrtrichtung und räumliche Position passen; die Spur bleibt bis zur Einmündung aktiv.
- Rundenzähler/Quiz verwenden denselben vorhandenen absoluten Fortschritt. Die Branch-Projektion ist monoton und hat dieselben Endpunkte wie die betreffende Hauptspur. Sprung, Turbo, Netzwerkkorrekturen und Anzeige nutzen die vorhandene Shortcut-Laufzeit.
- Der dritte Branch nutzt zusätzlich Bit `0x2000` im bestehenden kart flags Feld; Bit `0x400` für alte zweite Shortcuts bleibt gleich. Kein neues Feld oder NetLite-Version. Für die beiden neuen Branch-Kurse Host **und** Gäste einmal neu laden, damit beide dieselbe Geometrie benutzen.
- Die Landmarks bekommen die kompilierten Spuren optional als `_0x1fe3a6.scs`, damit ihre Modelle in einer separaten Änderung auf freie Flächen neben den Abzweigungen gesetzt werden können. Der optionale LAN-Server lädt die gleichen Daten und die gleiche Laufzeit.

## Prüfen
- `node --test n64-tests/branches.test.cjs`: alle fünf Spuren über echte Headless-Rennphysik anfahren, abzweigen und wieder einfädeln; Fortschritt, Rampe, Turbo-Pad und NetLite-Kennung prüfen.
- `CHROME_PATH=/pfad/zu/chromium node n64-tests/branches.browser.cjs`: echte Canvas2D-Strassenstriche und alle fünf Three.js-Strassenmeshes prüfen.
- `node --test n64-tests/circuits.test.cjs netlite-tests/codec.test.cjs`: bestehende Geometrie und Netzwerkformat regressionsprüfen.
- Im echten Schul-WLAN und auf physischen iPads nicht getestet.
