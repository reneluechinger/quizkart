# Handoff · Lebendiger Rennkommentar

Überarbeitet von Mini Nonen. Ein Führungswechsel wird erst nach rund 0,6 Sekunden stabiler Rangfolge als Überholmanöver gewertet. Das bisher führende Kart muss noch fahren und einen Platz verloren haben. Ein Verbindungsverlust, kurzes Rangflackern oder ein verspäteter Kommentar über ein inzwischen wieder geändertes Manöver wird nicht als Überholen angesagt.

- Der Host liest die Rennnamen aus derselben lokalen Zuordnung, die die Anzeige verwendet. Caption und gesprochener Satz sind identisch, z. B. «Führungswechsel! Zoë überholt Luca und übernimmt Platz eins.» Namenslose/unpassende Rennnamen fallen auf einen neutralen Satz zurück. Keine zusätzliche Übertragung von Namen oder sonstigen Daten; ausschliesslich lokale Systemstimmen.
- Mehr Varianten für Start, Führung, Schlussrunde, Flug, Turbo und Zieleinlauf. Für Siege im Rundenmodus wird der Name des ersten Karts im Ziel verwendet. Bei Zeitrennen wird kein erfundener Zieleinlauf angesagt.
- Ein Zufallszug pro tatsächlich gesprochener Rennansage: bei einem Wert unter 0,01 kommt genau «Adrian, tue bitte besser ufpasse!» zum eigentlichen Kommentar hinzu. Der Lautstärketest und stumme Texteinblendungen würfeln nicht.
- Lautstärke, Musik, Rennphysik und Netzwerkprotokoll bleiben unverändert. Die echte Schweizer Aussprache richtet sich weiterhin nach der lokalen Stimme des Hosts.

Tests: `node --test commentary-tests/commentary.test.cjs` (u. a. stabiler Führungswechsel, kein falsches Überholen bei Verbindungsverlust, exakter Satz und 10 Treffer auf 1’000 deterministische Stichproben). `commentary-tests/commentary.browser.cjs` prüft den Host-Schalter, eine simulierte lokale Schweizer Stimme, identische Caption/Sprache bei Überholen, getrennte Regler und die stumme Gastansicht.
