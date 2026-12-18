/* Quiz Kart NetLite v1: lossless encoding for the existing fast-channel race snapshots. */
(function (root, factory) {
  'use strict';
  const codec = factory();
  if (typeof module === 'object' && module.exports) module.exports = codec;
  else root.QuizKartNetLite = codec;
})(globalThis, function () {
  'use strict';
  const VERSION = 1;
  const MAX_BYTES = 8192, MAX_HEADER = 2048, MAX_KARTS = 24, MAX_OBJECTS = 256;
  const kartScales = [0, 1, 1, 100, 1, 1, 1, 1, 1, 10, 1, 1, 1, 1, 1, 100, 100, 100, 10, 1, 1];
  const objectScales = [1, 1, 1, 100, 1];
  const encoder = new TextEncoder();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  const scratch = new Uint8Array(MAX_BYTES);
  const idPattern = /^[A-Za-z0-9_-]{1,24}$/;

  function enabled() {
    return typeof location === 'undefined' || new URLSearchParams(location.search).get('qknet') !== 'legacy';
  }

  // Return null on an unfamiliar schema/value: the caller sends the unchanged JSON.
  function pack(snapshot) {
    if (!snapshot || snapshot.t !== 's' || !Number.isSafeInteger(snapshot.n) || !Array.isArray(snapshot.k) ||
        !Array.isArray(snapshot.o) || snapshot.k.length > MAX_KARTS ||
        snapshot.o.length > MAX_OBJECTS) return null;
    let at = 0;
    function byte(n) {
      if (at >= scratch.length) throw new RangeError('frame limit');
      scratch[at++] = n;
    }
    function uint(n) {
      while (n >= 128) { byte((n & 127) | 128); n >>>= 7; }
      byte(n);
    }
    function number(v, scale) {
      if (typeof v !== 'number' || !Number.isFinite(v)) throw new TypeError('numeric field');
      const n = Math.round(v * scale);
      if (n < -2147483648 || n > 2147483647 || n / scale !== v) throw new RangeError('inexact field');
      uint(((n << 1) ^ (n >> 31)) >>> 0);
    }
    try {
      const {k, o, ...header} = snapshot;
      const h = encoder.encode(JSON.stringify(header));
      if (h.length > MAX_HEADER) return null;
      byte(0x51); byte(0x4b); byte(VERSION);
      uint(h.length);
      scratch.set(h, at);
      at += h.length;
      uint(k.length);
      for (const row of k) {
        if (!Array.isArray(row) || row.length < 15 || row.length > kartScales.length ||
            typeof row[0] !== 'string' || !idPattern.test(row[0])) return null;
        byte(row.length);
        byte(row[0].length);
        for (let j = 0; j < row[0].length; j++) byte(row[0].charCodeAt(j));
        for (let j = 1; j < row.length; j++) number(row[j], kartScales[j]);
      }
      uint(o.length);
      for (const row of o) {
        if (!Array.isArray(row) || row.length !== objectScales.length) return null;
        for (let j = 0; j < row.length; j++) number(row[j], objectScales[j]);
      }
      return scratch.slice(0, at).buffer;
    } catch (_) {
      return null;
    }
  }

  function unpack(buffer) {
    if (!(buffer instanceof ArrayBuffer) || buffer.byteLength > MAX_BYTES) return null;
    const bytes = new Uint8Array(buffer);
    let at = 0;
    function byte() {
      if (at >= bytes.length) throw new RangeError('truncated frame');
      return bytes[at++];
    }
    function uint() {
      let n = 0;
      for (let shift = 0; shift <= 28; shift += 7) {
        const b = byte();
        if (shift === 28 && b > 15) throw new RangeError('invalid varint');
        n |= (b & 127) << shift;
        if (!(b & 128)) return n >>> 0;
      }
      throw new RangeError('invalid varint');
    }
    function number(scale) {
      const n = uint();
      return ((n >>> 1) ^ -(n & 1)) / scale;
    }
    try {
      if (byte() !== 0x51 || byte() !== 0x4b || byte() !== VERSION) return null;
      const len = uint();
      if (len > MAX_HEADER || at + len > bytes.length) return null;
      const header = JSON.parse(decoder.decode(bytes.subarray(at, at + len)));
      at += len;
      if (!header || header.t !== 's' || !Number.isSafeInteger(header.n) ||
          Object.prototype.hasOwnProperty.call(header, 'k') ||
          Object.prototype.hasOwnProperty.call(header, 'o')) return null;
      const nk = uint();
      if (nk > MAX_KARTS) return null;
      const k = [];
      for (let i = 0; i < nk; i++) {
        const count = byte(), idLen = byte();
        if (count < 15 || count > kartScales.length || idLen < 1 || idLen > 24) return null;
        let id = '';
        for (let j = 0; j < idLen; j++) id += String.fromCharCode(byte());
        if (!idPattern.test(id)) return null;
        const row = [id];
        for (let j = 1; j < count; j++) row.push(number(kartScales[j]));
        k.push(row);
      }
      const no = uint();
      if (no > MAX_OBJECTS) return null;
      const o = [];
      for (let i = 0; i < no; i++) o.push(objectScales.map(number));
      if (at !== bytes.length) return null;
      return {...header, k, o};
    } catch (_) {
      return null;
    }
  }

  // The same RTC channel still accepts text frames from an older host.
  function readFast(data) {
    return typeof data === 'string' ? JSON.parse(data) : unpack(data);
  }

  return Object.freeze({VERSION, MAX_KARTS, enabled, pack, unpack, readFast});
});
