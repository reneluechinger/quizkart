# Streckeninteraktionen · Mini Nonen · 18. Dezember 2026

Alle 16 N64-inspirierten Rundkurse geprüft. Eigene Formen/Modelle, keine importierten Nintendo-Assets. Die Spielmechanik greift bekannte Streckenideen auf, ist aber keine 1:1-Umsetzung aller Originaldetails oder Glitches. Die sechs übrigen Strecken werden nicht geändert.

| Kurs | Fahrbare Interaktion |
| --- | --- |
| Luigi Raceway | Beweglicher Ballon: kurzer Geschwindigkeitsimpuls bei tiefer Position |
| Moo Moo Farm | Auftauchende Maulwürfe, mit sichtbaren Spuren vor dem Auftauchen |
| Koopa Troopa Beach | Quer laufende Krabben; bestehende Höhlen- und flache Strandroute erhalten |
| Kalimari Desert | Bestehender Zug mit zwei Übergängen, Signalen und Bremse bleibt |
| Toad’s Turnpike | Fahrende Lieferwagen und Lastwagen in beiden Spurhälften |
| Frappe Snowland | Schneemänner bremsen bei Berührung |
| Choco Mountain | Rollende Felsbrocken mit Vorwarnung |
| Mario Raceway | Seitlich vorstossende Schnapp-Pflanzen |
| Wario Stadium | Bestehender grosser Sprung über die tiefere Fahrbahn, Rampen und Turbos bleiben |
| Sherbet Land | Seitlich rutschende Pinguine |
| Royal Raceway | Schnapp-Pflanzen; bestehender Sprung über das Wasser bleibt |
| Bowser’s Castle | Warnmarkierungen und versetzt fallende Steinblöcke |
| DK’s Jungle Parkway | Fallende Dschungelfrüchte; bestehender Flusssprung bleibt |
| Yoshi Valley | Rollendes Ei nach den Verzweigungen; alle drei Alternativrouten bleiben |
| Banshee Boardwalk | Tief kreuzende Fledermäuse in zwei Abschnitten |
| Rainbow Road | Pendelnde Sternwächter; offene Kanten und Sternsprung bleiben |

Referenzen: [Nintendo CH: Mario Kart 64](https://www.nintendo.com/de-ch/Spiele/Nintendo-64/Mario-Kart-64-269558.html), [Nintendo-Handbuch, 16 Kursnamen](https://www.nintendo.com/eu/media/downloads/games_8/emanuals/nintendo_8/Manual_Nintendo64_MarioKart64_EN.pdf#page=5).

## Weiterarbeiten
- `quizkart-track-interactions.js` bündelt Positionen, Timing, gemeinsame Kollisionsgrenzen und einfache 2D-/3D-Modelle. Die geometrische Deckprüfung schützt Überführungen und getrennte Nebenrouten. Karts werden bei Berührung abgebremst, nicht zurückgesetzt oder festgehalten. Die Ballonwirkung ist eine lokale Beschleunigung, kein zusätzliches Inventar.
- `index.html` schliesst das Modul an dieselben Bewegungs- und Zeithooks wie den Kalimari-Zug an. Alle Clients verwenden die bereits vorhandene Rennzeit. Keine neuen Paketfelder oder Spielobjekte. Mehrspieler nutzt unverändert den bestehenden Browser-Host; es wird kein externer Rennserver aktiviert.
- Tests: `node --test n64-tests/track-interactions.test.cjs`. Browser mit Playwright, Chromium und Three.js: `CHROME_PATH=/pfad/chromium node n64-tests/track-interactions.browser.cjs`. Schul-WLAN und physische iPads wurden nicht geprüft.
