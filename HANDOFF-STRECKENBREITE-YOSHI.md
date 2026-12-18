# Handoff · Breitere Strecken und saubere Yoshi-Abzweigungen

Überarbeitet von Mini Nonen. 19 von 22 Hauptstrecken sind breiter: neu 222–252 statt 210 Einheiten. Yoshi’s Valley wurde auf 232 verbreitert; seine drei Nebenrouten auf 124–126. Auch die beiden Abzweigungen von Koopa Troopa Beach sind breiter. Rainbow Road, der enge Spuk-Parcours und Banshee Boardwalk behalten die Hauptbreite. Offene Kanten und die gewollten alten Rennsprünge bleiben, inklusive DK-Flusssprung.

- Renderer, Wände, Streckenhindernisse und Pads beziehen dieselbe Breite aus `QuizKartN64.roadWidth()`. Randdekoration wird für die breitere Fahrbahn freigehalten. Nur die Fahrbahn wird breiter; die NetLite-Nachrichten bleiben unverändert.
- Bei den fünf befahrbaren Alternativrouten werden 2D-Anschlüsse bis zum tatsächlichen Überlappungsbereich gezeichnet. Die 3D-Hauptschiene öffnet sich nur an einer echten Anschlussstelle, nicht an einer Strecke auf anderer Höhe.
- Yoshi’s hoher Umweg wird über zwei fast gleich hohe Kreuzungsstellen geführt. Einmal zugewiesene Spuren behalten ihren lokalen Abschnitt; aus dem vorhandenen Fortschrittsindex lässt sich dieser nach einem Zustandswechsel wiederfinden. Start und Ziel der Nebenrouten sowie die Wertungszuordnung bleiben gleich.
- Die vier sichtbaren Unterbrüche auf den Hauptlinien sind beabsichtigte Sprünge: Weihnachtsstrecke, Wario Stadium, Royal Raceway und D.K.’s Jungle Parkway.

Tests: Alle 22 Hauptlinien auf Rundenschluss und die vier gewollten Sprünge geprüft, alle fünf Nebenrouten per Rennphysik gefahren und Yoshi-Überführungen, Pad-Verhalten, Hochgeschwindigkeitslandung und NetLite geprüft. Host und Mitfahrende vor dem nächsten Rennen gemeinsam neu laden, weil alte Tabs sonst mit abweichenden Fahrbahnbreiten rechnen. Rücknahme per Revert dieses separaten Commits. Kein Test im echten Schul-WLAN.
