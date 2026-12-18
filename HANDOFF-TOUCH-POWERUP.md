# Quiz Kart: Power-up-Taste auf Touchgeräten (Mini Nonen)

Die bestehende Item-Taste sitzt mittig direkt über «Links». Der Abstand
beträgt 10 CSS-Pixel. Desktop behält die mittige Position. Nur CSS und
Cache-Version geändert; alle Eingaben, Power-ups und der Netcode bleiben gleich.

Browserprüfung: `node graphics-tests/touch-item.cjs` mit Chromium und
Playwright. Geprüft sind Tablet hoch/quer, Handy hoch/quer, Classic und
Desktop. Der Tap trifft die bestehende Item-Taste und nicht die Lenkung.
