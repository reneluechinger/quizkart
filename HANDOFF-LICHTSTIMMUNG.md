# Quiz Kart · Lichtstimmungen für alle 22 Strecken

Stand 2. Januar 2027. Datei `quizkart-sunset.js`. Strecken, Fahrphysik, Quiz und Netzcode bleiben gleich.

Vergleich mit der bisherigen Ansicht: `?qkabend=0`. Nur einzelne Strecken neu zeigen: `?qknur=candy,n64-rainbow-road`.

## Stimmungen
| Strecke | Stimmung |
|---|---|
| Wiese, Luigi Raceway, Mario Raceway | klarer Tag |
| Moo Moo Farm, Yoshi Valley | goldener Nachmittag |
| Royal Raceway | pastellfarbener Frühlingstag |
| DK's Jungle Parkway | feuchter Dschungelmorgen mit Glühpunkten |
| Koopa Troopa Beach, Kalimari Desert, Choco Mountain, Dirt Stadium, Wario Stadium, Vulkan | Abendsonne in verschiedenen Farben |
| Frappe Snowland | kalter Morgen mit Glitzerschnee |
| Sherbet Land | spiegelndes Eis unter Polarlicht |
| Toad's Turnpike | Nacht mit leuchtenden Fenstern und nasser Strasse |
| Banshee Boardwalk, Grusel | Mondnacht |
| Xmas | Winterabend |
| Bowser's Castle | Lavameer und Glut |
| Candy | rosa Himmel, glänzende Schokoladenstrasse |
| Rainbow Road | Weltraum mit Nebel und Sternen |

## Aufbau
- **Stimmung:** Jede Strecke hat eine Zeile in `MOODS` (Erklärung der Felder direkt darüber). Farben, Sonnenstand, Helligkeit, Nässe und Teilchen lassen sich dort ändern.
- **Himmel:** einmal je Streckenwechsel gemalt (`paintSky`, `silhouette`), dazu eine Spiegelungskarte für den Kartlack.
- **Licht:** Die Uniforms in `moodUniforms` wechseln je Strecke, die Shader bleiben dieselben. Unbeleuchtete Flächen werden auf `MeshLambertMaterial` umgestellt, gezeichnete Kulissen behalten ihre Comic-Stufen.
- **Schatten:** ein Schattenbild (3072 × 1536) für die ganze Strecke, berechnet beim Laden und beim Wechsel der Grafikstufe. Karts haben einen eigenen Schatten in Kartform.
- **Spiegelungen:** Wasser, Eis, nasse Strassen und Kartlack spiegeln den gemalten Himmel samt Silhouette. Andere Objekte spiegeln sich nicht.

## Grafikstufen
| Stufe | Inhalt |
|---|---|
| niedrig | harte Schattenkante, weicher Fleck unter dem Kart, einfachere Wellen |
| mittel, hoch | weiche Schattenkante, Kartschatten, spiegelnde Fahrbahn, Teilchen in der Luft, Vögel |

Die bestehende Automatik wählt die Stufe anhand der Bildrate. «Bewegung reduzieren» hält Wellen an und blendet Vögel und Teilchen aus.

## Sicherheitsnetz
Bei einem Fehler im Aufbau oder einem Shaderfehler baut das Spiel die Strecke in der bisherigen Ansicht neu auf. Verliert das Gerät den Grafikkontext, werden Schattenbild und Spiegelung danach neu berechnet.

## Warum three.js r128 bleibt
Alles hier läuft mit der vorhandenen Version. Ein Sprung auf eine aktuelle Version würde eine Umstellung auf ES-Module verlangen.

## Anpassen und testen
Nach Änderungen an `quizkart-sunset.js` die Zahl hinter `?v=` in `index.html` erhöhen.
`CHROME_PATH=… node n64-tests/sunset.browser.cjs` prüft alle Strecken, Wechsel, Stufen, Rückfall und Kontextverlust.

Die Bildrate auf echten iPads wurde nicht gemessen. Auf einem Rechner ohne Grafikkarte brauchte ein Bild auf fünf geprüften Strecken 1,3- bis 2-mal so lang wie vorher.

Vorgehen und Richtwerte stammen aus dem Skill `threejs-aaa-graphics-builder` (majidmanzarpour/threejs-game-skills, MIT). Es wurde kein Code daraus übernommen.
