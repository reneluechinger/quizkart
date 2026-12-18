# Rainbow Road ohne Leitplanken | Mini Nonen

## Verhalten
- Nur Rainbow Road fällt seitlich in den Weltraum. Die Hauptroute und vorhandene Abzweigungen haben keine Wandkorrektur. Die dünnen hellen Ränder liegen flach auf der Fahrbahn und haben keine Kollision.
- 2D lässt die äusseren Leitplanken-Bänder weg. 3D baut keine Leitplanken, Kappen oder an den Boden gezogenen Gelände-Seitenwände für diese Strecke. Statt der dekorativen Pfostenreihen bleiben einzelne glitzernde Sterne.
- Ein gültiger Sprung oder Flugzustand darf über Luft führen. Ohne Fahrbahn unter dem Kart beim Ende der Flugphase fällt es. Bereits registrierte Shortcut-Spuren bearbeiten ihren eigenen Flug und Landepunkt vor dem normalen offenen Rand.
- Der Host benutzt bestehende Fall-/Respawn-Zustände und die vorhandene NetLite-Snapshot-Struktur. Der Fall verwendet die bisherige 2D-/3D-Animation und einen eigenen Hinweis. Wiedereinstieg auf der Fahrbahn knapp hinter dem letzten sicheren Punkt, ohne zusätzlichen Rundenfortschritt. Die Projektion bleibt beim lokalen Abschnitt, auch dort, wo sich die Strecke in der Draufsicht kreuzt.

## Prüfen
- node --test n64-tests/rainbow-edges.test.cjs
- CHROME_PATH=/pfad/chromium node n64-tests/rainbow-edges.browser.cjs
- Nach dem Aktualisieren Host und Gäste einmal neu laden. Kein echter iPad-/Schul-WLAN-Test.
