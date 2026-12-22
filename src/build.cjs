#!/usr/bin/env node
/* Setzt src/quizkart-core.js komprimiert in index.html ein.
   Bauen:  npm install --no-save terser && node src/build.cjs
   Prüfen: node src/build.cjs --check */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..'), page = path.join(root, 'index.html');
(async () => {
  const { minify } = require('terser');
  const source = fs.readFileSync(path.join(__dirname, 'quizkart-core.js'), 'utf8');
  // Nur Leerraum und Syntax kürzen. Namen bleiben, weil Tests und Rennserver sie brauchen.
  const { code } = await minify(source, { compress: false, mangle: false, format: { quote_style: 1 } });
  const core = code.trim().replace(/<\/script/g, '<\\/script');
  const html = fs.readFileSync(page, 'utf8');
  const start = Math.max(html.lastIndexOf('<script>(function'), html.lastIndexOf('<script>(()')) + 8;
  if (start < 8) throw new Error('Spielkern in index.html nicht gefunden');
  const next = html.slice(0, start) + core + html.slice(html.indexOf('</script>', start));
  if (process.argv.includes('--check')) {
    if (next !== html) { console.error('index.html passt nicht zu src/quizkart-core.js'); process.exit(1); }
    console.log('OK, index.html passt zum Quellcode');
  } else { fs.writeFileSync(page, next); console.log('index.html gebaut'); }
})().catch(e => { console.error(e.message); process.exit(1); });
