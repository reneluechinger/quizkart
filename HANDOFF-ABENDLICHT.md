# Quiz Kart · Abendlicht auf Koopa Troopa Beach

Stand 2. Januar 2027. Neue Datei `quizkart-sunset.js`. Betroffen ist nur Koopa Troopa Beach. Strecke, Fahrphysik, Quiz und Netzcode bleiben gleich.

Vergleich mit der bisherigen Ansicht: `?qkabend=0` an die Adresse hängen.

## Was dazukommt
- **Himmel:** gemalter Abendhimmel mit tiefer Sonne, Wolkenbänken und Inseln am Horizont. Ersetzt die Berge und die 3D-Wolken.
- **Licht:** warmes Sonnenlicht von der Seite, kühles Himmelslicht im Schatten. Die unbeleuchteten Flächen der Strecke werden dafür auf `MeshLambertMaterial` umgestellt.
- **Schatten:** ein Schattenbild (3072 × 1536) für die ganze Strecke. Es wird beim Laden und beim Wechsel der Grafikstufe berechnet, nicht in jedem Bild. Karts haben einen eigenen Schatten in Kartform, der über die Fahrbahn gleitet.
- **Spiegelungen:** Meer und Lagunen spiegeln den gemalten Himmel, der Kartlack nutzt daraus eine vorberechnete Spiegelungskarte. Andere Objekte spiegeln sich nicht.
- **Meer:** bewegte Wellen, Sonnenweg, auslaufender Schaum, nasser Sand. Ein paar Möwen.

## Grafikstufen
| Stufe | Inhalt |
|---|---|
| niedrig | harte Schattenkante, weicher Fleck unter dem Kart, einfachere Wellen |
| mittel, hoch | weiche Schattenkante, Kartschatten, Glanz auf der Fahrbahn, Möwen, Sonnenschein |

Die bestehende Automatik wählt die Stufe anhand der Bildrate. «Bewegung reduzieren» hält Wellen an und blendet Möwen aus.

## Sicherheitsnetz
Bei einem Fehler im Aufbau oder einem Shaderfehler baut das Spiel die Strecke in der bisherigen Ansicht neu auf. Verliert das Gerät den Grafikkontext, werden Schattenbild und Spiegelung danach neu berechnet.

## Warum three.js r128 bleibt
Alles hier läuft mit der vorhandenen Version. Ein Sprung auf eine aktuelle Version hätte Farben und Licht aller 22 Strecken verändert.

## Auf weitere Strecken übertragen
`ID`, Sonnenrichtung (`AZ`, `EL`), `paintSky`, Dunstfarben (`HAZE`) und `SHORE` sind auf den Strand abgestimmt. Licht, Schattenbild und `kart` lassen sich direkt weiterverwenden.
Die Aufrufe im Kern heissen `QuizKartSunset.dress`, `QuizKartSunset.kart` und `scene.userData.qkSunset`. Nach Änderungen an `quizkart-sunset.js` die Zahl hinter `?v=` in `index.html` erhöhen.

## Test
`CHROME_PATH=… node n64-tests/sunset.browser.cjs`

Die Bildrate auf echten iPads wurde nicht gemessen. Auf einem Rechner ohne Grafikkarte brauchte ein Bild in der letzten Messung je nach Stufe rund 1,4- bis 2-mal so lang wie vorher. Die Werte schwanken von Lauf zu Lauf.

Vorgehen und Richtwerte stammen aus dem Skill `threejs-aaa-graphics-builder` (majidmanzarpour/threejs-game-skills, MIT). Es wurde kein Code daraus übernommen.
