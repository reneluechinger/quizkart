# Handoff · Grosser Sprung in DK’s Jungle Parkway

Der bestehende Sprung über den Fluss hält die Karts rund vier Sekunden in der Luft. Absprung, Landepunkt und Streckenverlauf bleiben gleich; der Sprungbogen ist höher, und die Karts rollen mit erhaltenem Tempo aus der Landung. Nur dieser Sprung ist betroffen, nicht die kleinen Schanzen, andere Strecken oder der frei steuerbare Flug-Boost.

- `quizkart-n64.js`: Option `airtime` am DK-Streckensprung; `stepMainGap` schiebt entlang der bestehenden Flussachse. Die normale Position dient auch bei einem Rejoin als Flugphase.
- `index.html`: Der bisherige gemeinsame Physikpfad für Host, Gast und optionalen Rennserver nutzt die Option nur in dieser markierten Lücke. Bestehende Luft-Abwehr von Gastpositionsmeldungen und reguläres Strecken-Tracking bleiben erhalten. Keine neuen Netzfelder.
- Tests: `node --test n64-tests/race-features.test.cjs` prüft 20 Anfahrten mit unterschiedlichen Geschwindigkeiten und Spuren für DK, die kürzeren Sprünge in Royal Raceway und Wario Stadium, echte Host-Physik und NetLite. Der separate Browser-Smoke-Test ist `n64-tests/dk-jump.browser.cjs` (Chromium, playwright-core und three).
- Rücknahme: Nur diesen separaten Commit zurücknehmen. Das Flug-Abkürzungs-Update bleibt dabei erhalten.
