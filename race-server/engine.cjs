// Use the same physics and track data as the browser. Each room has its own track globals.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const game = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('class _0x257d87'))?.[1];
const dom = 'const _0x1c5d68=';
const decoder = 'function a0_0x5d4e(';
if (!game || game.split(dom).length !== 2 || game.split(decoder).length !== 2) {
  throw Error('Quiz Kart engine boundary changed; check and update the server adapter.');
}
const script = new vm.Script(game.slice(0,game.indexOf(dom)) +
  'globalThis.race = { engine:new _0x257d87(), allowed:_0x364e71, tracks:_0x2e5f59.length, parse:_0x29ae42 };' +
  '}()));'+game.slice(game.indexOf(decoder)), {filename:'quizkart-shared-engine.js'});
const track = new vm.Script(fs.readFileSync(path.join(root,'quizkart-dirt-stadium.js'),'utf8'));
const netLite = new vm.Script(fs.readFileSync(path.join(root,'quizkart-netlite.js'),'utf8'));
const retro = ['quizkart-n64-data.js','quizkart-n64-branches-data.js','quizkart-branch-routes.js','quizkart-kalimari-train.js','quizkart-n64.js','quizkart-track-interactions.js','quizkart-flight-cut.js'].map(f => new vm.Script(fs.readFileSync(path.join(root,f),'utf8'),{filename:f}));
const walls = new vm.Script(fs.readFileSync(path.join(root,'quizkart-wall-contact.js'),'utf8'));
function createEngine(){
  const context = vm.createContext({TextEncoder,TextDecoder},{codeGeneration:{strings:false,wasm:false}});
  for(const asset of [track,...retro,walls,netLite,script]) asset.runInContext(context,{timeout:1500});
  return {...context.race, pack:context.QuizKartNetLite.pack};
}
module.exports={createEngine,root};
