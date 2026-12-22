# Quiz-Kart 3D

Quiz-Rennspiel für den Unterricht. © 2026 Mario Wagner. Alle Rechte vorbehalten.

## NetLite: Netzcode überarbeitet von Mini Nonen
Seit 17. Dezember 2026 auf `main`. Diese Version enthält NetLite bereits. Es muss kein Patch mehr eingespielt werden. Details, Messwerte und der Einstiegspunkt für Claude stehen im [Übergabeprotokoll](HANDOFF-NETLITE.md).

Zum lokalen Test im heruntergeladenen und entpackten Ordner vom Terminal aus:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

[Host auf localhost öffnen](http://localhost:8080/). In einem zweiten Tab mit Raumcode und Testnamen beitreten. Für einen A/B-Vergleich einen neuen Host-Raum mit [Legacy-Paketformat](http://localhost:8080/?qknet=legacy) starten. Für iPads im Schul-WLAN die Testversion auf einem erreichbaren HTTPS-Testhost bereitstellen. Die lokale Startanleitung auf 127.0.0.1 ist nur für den gleichen Mac gedacht.

## Neon Cup: Grafik überarbeitet von Mini Nonen
Die Grafikmodernisierung ist separat vom Netzcode. [Handoff mit Grenzen, Tests und iPad-Hinweisen](HANDOFF-NEON-CUP.md). Mit `?qklook=classic` kannst du jederzeit die bisherige Darstellung vergleichen, ohne NetLite abzuschalten.

## Quellcode ändern
Der lesbare Spielkern liegt in [`src/quizkart-core.js`](src/quizkart-core.js). Das Skript in `index.html` ist nur die komprimierte Fassung davon und wird nicht von Hand geändert.

```sh
npm install --no-save terser
node src/build.cjs          # baut index.html neu
node src/build.cjs --check  # prüft, ob index.html zum Quellcode passt
```

Der Code wird seit dem 22. Dezember 2026 nicht mehr verschleiert. Viele Variablen tragen noch Namen wie `_0x348df1` aus der früheren Fassung, sie können nach und nach sprechende Namen bekommen. Tests und Rennserver greifen auf einige davon zu.

## Üben nach Thema
Öffne [Quiz Kart](https://reneluechinger.github.io/quizkart/) und wähle ein Set im Trainingsbereich. Zum Beispiel: [Hebel üben](https://reneluechinger.github.io/quizkart/?set=mechanik-hebel). Hinweise zur Pflege stehen im [Quizbank-Handoff](HANDOFF-QUIZBANK.md).

## Separater Rennserver (optional)

Für Klassenrennen mit bis zu 24 Karts gibt es neben GitHub Pages einen
servergestützten Modus. Der Server berechnet Rennen und Quiz, der Browser
steuert und zeichnet. Die Klasse verbindet sich mit dem Server statt mit dem
Lehrerbrowser. Der bestehende GitHub-Pages-Link bleibt der WebRTC-Rückfall.

[Start, Hosting und Claude-Handoff](HANDOFF-RENN-SERVER.md)
