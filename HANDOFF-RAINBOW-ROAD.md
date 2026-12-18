# Quiz Kart: Rainbow Road mit offenen Kanten und Sternsprung

- Rainbow Road hat keine Leitplanken und keine unsichtbaren Seitenwände. Die schmalen farbigen Linien sind Markierungen auf der Fahrbahn. Wer hinausfährt, fällt und wird auf den letzten sicheren Abschnitt zurückgesetzt. Dabei wird kein Rundenfortschritt gutgeschrieben.
- Die goldene Markierung am rechten Rand zeigt den Sternsprung. Rechts einordnen und mit Tempo geradeaus über die Markierung fahren. Wer sauber abspringt, landet auf der tieferen Spur. Die dazwischen überflogene Quizstation wird für die Runde nicht gestrichen.
- Der Flug ist keine unsichtbare Fahrbahn. Nicht markierte Sprünge über den Rand und verfehlte Landungen sind normale Stürze. Die anderen Strecken behalten ihre Begrenzungen.
- Die 3D-Strecke hängt im Sternenhimmel statt auf einem sichtbaren Boden. Beide Ansichtsmodi benutzen dieselben Fahrregeln. NetLite nutzt die bestehenden Felder; alle Geräte müssen vor einer gemeinsamen Fahrt dieselbe Version neu laden.
- Tests: `node --test n64-tests/rainbow-edges.test.cjs n64-tests/rainbow-shortcut.test.cjs`, darunter Landung, Reset, Rundenfortschritt, NetLite und realer Rennablauf. `n64-tests/rainbow-edges.browser.cjs` prüft beide Ansichten und Eingaben in Chromium. Die Einzel-HTML wird separat im privaten Space abgelegt; sie braucht für Solo keine Internetverbindung.
