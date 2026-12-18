const assert = require('node:assert/strict');
const test = require('node:test');
const {pack, unpack, readFast, VERSION, MAX_KARTS} = require('../quizkart-netlite.js');

function frame(n, objects = 0) {
  return {
    t: 's', ph: 'race', cd: 0, rt: 98.7, end: -1, pause: 0, laps: 4,
    tr: 'vulkan', gq: 1, tl: null, n: 1250, b: '111001100111', extra: 'ä',
    k: Array.from({length:n}, (_, i) => {
      const row = [i === 0 ? 'p1' : 'b' + i, 2700 - 31 * i, 1220 + 13 * i, -2.35 + 0,
        2, i % 2 ? 0 : 4096, i+1, 2, -1, 2.3, 7, 0, 3, -33, 120, -0.11, 0.71,
        0.19, 8.2, 10, 5];
      return i % 3 ? row.slice(0, 15+i%7) : row;
    }),
    o: Array.from({length:objects}, (_, i) => [i%8, 440+i, 1500+20*i, -3.17, -1]),
  };
}
test('race snapshots round trip losslessly, including optional trailing fields', () => {
  for (const n of [0, 1, 2, 8, 14, 20, 21, MAX_KARTS]) {
    const src = frame(n, n);
    const out = pack(src);
    assert.ok(out instanceof ArrayBuffer);
    assert.deepEqual(unpack(out), src);
    assert.deepEqual(readFast(out), JSON.parse(JSON.stringify(src)));
  }
});
test('fast channel still accepts old host JSON, reliable events bypass this codec', () => {
  const src = frame(7, 1);
  assert.deepEqual(readFast(JSON.stringify(src)), src);
  assert.equal(pack({t:'q', answer:1}), null);
  assert.equal(pack({t:'pos', x:2}), null);
});
test('a pinned v1 encoder must not silently quantise or swallow a changed protocol', () => {
  const src = frame(1);
  src.k[0][3] = 1.23456;
  assert.equal(pack(src), null);
  src.k[0][3] = -2.35;
  src.o = [[0, 8, 10, null, -1]];
  assert.equal(pack(src), null);
  src.o = [];
  src.k[0].push(7);
  assert.equal(pack(src), null);
  assert.equal(MAX_KARTS, 24);
  assert.equal(pack(frame(25)), null);
  assert.equal(pack({...frame(1), b:'1'.repeat(3000)}), null);
});
test('truncated, oversized, trailing or unknown version frames are rejected', () => {
  const buf = pack(frame(3, 2));
  for (let n = 0; n < buf.byteLength; n++) assert.equal(unpack(buf.slice(0,n)), null);
  const badVersion = new Uint8Array(buf.slice(0));
  badVersion[2] = VERSION + 1;
  assert.equal(unpack(badVersion.buffer), null);
  assert.equal(unpack(new ArrayBuffer(8193)), null);
  const appended = new Uint8Array(buf.byteLength + 1);
  appended.set(new Uint8Array(buf));
  assert.equal(unpack(appended.buffer), null);
});
test('20-kart example is materially smaller; reports payload only', t => {
  const src = frame(20, 6);
  const json = Buffer.byteLength(JSON.stringify(src)), packed = pack(src).byteLength;
  t.diagnostic(`fixture: ${json} -> ${packed} bytes/frame, ${(100*(1-packed/json)).toFixed(1)}% smaller`);
  assert.ok(packed < json * .72);
});
