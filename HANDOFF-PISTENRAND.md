# Quiz Kart · Pistenrand der 16 N64-inspirierten Kurse

Stand 1. Januar 2027. Neue Datei `quizkart-trackside.js`. Strecken, Fahrphysik, Netzcode und Rennuhr bleiben gleich, es kommen nur Objekte zum Ansehen dazu. Alles ist aus einfachen 3D-Formen selbst modelliert, ohne übernommene Figuren, Texturen oder Logos.

## Was dazukommt
- **Direkt neben der Piste:** Gras, Blumen, Muscheln, Steine, Schneehaufen, Farne, Seerosen, je nach Strecke.
- **Rennstimmung:** Publikum in Festzonen, Wimpelketten, Banner, Streckenposten, Zelte. Banshee Boardwalk und Rainbow Road haben statt Publikum Lichter am Rand.
- **Kulissen:** Bauernhof, Strand mit Meer, Westernstadt, Hochhäuser, Hütten, Burg, Dschungeltempel, Planeten und mehr.
- **Leichte Bewegung:** hüpfendes Publikum, wehende Wimpel, schaukelnde Boote, drehende Windmühlen, ein Riesenrad.

## Grafikstufen
| Stufe | Inhalt | Bewegung |
|---|---|---|
| niedrig | Grundbestand, rund ein Drittel | keine |
| mittel | rund zwei Drittel | ja |
| hoch | alles | ja |

Die bestehende Automatik wechselt die Stufe anhand der Bildrate. Wer im Gerät «Bewegung reduzieren» eingeschaltet hat, sieht alles ruhig.

## Anpassen
Jede Strecke hat in `plans` eine Zeile: `ground` (Kleines am Rand), `side` (Ausstattung), `mid` (Innenfeld), `rim` (Randzone), `far` (Horizont), `air` (Ballone), `crowd` (Kopfbedeckung des Publikums), `fest` (Farben der Wimpel). Mehrfach genannte Objekte kommen häufiger vor. Die Objekte selbst stehen in `lib`.

Der Kern ruft `QuizKartTrackside.draw` beim Aufbau und `scene.userData.qkTrackside` je Bild auf. Nach Änderungen an `src/quizkart-core.js` gilt wie bisher `node src/build.cjs`. Bei Änderungen an der neuen Datei die Zahl hinter `quizkart-trackside.js?v=` in `index.html` erhöhen.

## Test
`node --test n64-tests/trackside.test.cjs` prüft auf allen 16 Kursen jeden Eckpunkt gegen Fahrbahn und Abzweigungen, vergleicht die Streckendaten vor und nach dem Aufbau und begrenzt Dreiecke und Netze.

Die Bildrate auf echten iPads wurde noch nicht gemessen. Die 2D-Ansicht zeigt die neuen Details nicht.
