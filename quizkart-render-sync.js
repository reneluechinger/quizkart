/** Render-side snapshot interpolation, with no network or simulation side effects. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.QuizKartRenderSync = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  // Room snapshots have a lifetime sequence. A reconnect starts a new client.
  // Locally generated (solo / teacher) snapshots may be unnumbered.
  function isFresh(last, next) {
    return next == null || (Number.isSafeInteger(next) && next >= 0 && (last == null || next > last));
  }

  // A deeper jitter buffer may temporarily hold the last rendered frame, but
  // never replay time already displayed or extrapolate beyond received snapshots.
  function playhead(client, desired, first, latest) {
    const last = client.qkDrawTime;
    const next = Math.min(latest, Math.max(first, desired, last ?? first));
    client.qkDrawTime = next;
    return next;
  }

  // Buffered deliveries may arrive only milliseconds apart. Use their actual
  // interval, rather than stopping the tween at a fraction of a 16 ms floor.
  function fraction(time, start, end) {
    if (end <= start) return 1;
    return Math.min(1, Math.max(0, (time - start) / (end - start)));
  }

  // Existing epoch means the host deliberately invalidated the old trajectory.
  function switchedEpoch(previous, next) {
    return (previous[12] | 0) !== (next[12] | 0);
  }

  return Object.freeze({isFresh, playhead, fraction, switchedEpoch});
});
