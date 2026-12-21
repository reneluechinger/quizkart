/* Room invitation: QR code and link. The room code in the address is read once and then removed. */
(function (root) {
  'use strict';
  const valid = /^[A-HJ-NP-Z2-9]{4}$/;
  function invited() {
    try {
      const url = new URL(location.href);
      const code = (url.searchParams.get('raum') || '').trim().toUpperCase();
      if (!url.searchParams.has('raum')) return '';
      url.searchParams.delete('raum');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
      return valid.test(code) ? code : '';
    } catch (_) { return ''; }
  }
  function link(code) {
    return location.origin + location.pathname.replace(/index\.html$/, '') + '?raum=' + code;
  }
  function svg(text) {
    const qr = root.qrcode(0, 'M');
    qr.addData(text); qr.make();
    const n = qr.getModuleCount(), q = 4;
    let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) d += 'M' + (x + q) + ' ' + (y + q) + 'h1v1h-1z';
    const s = n + 2 * q;
    return '<svg viewBox="0 0 ' + s + ' ' + s + '" role="img" aria-label="QR-Code zum Beitreten" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h' + s + 'v' + s + 'H0z"/><path fill="#0a1220" d="' + d + '"/></svg>';
  }
  function show(code) {
    const box = document.getElementById('qkInvite');
    if (!box || !valid.test(code) || typeof root.qrcode !== 'function') return;
    const url = link(code), big = document.getElementById('qkInviteBig');
    let art;
    try { art = svg(url); } catch (_) { return; }
    box.hidden = false;
    document.getElementById('qkInviteQr').innerHTML = art;
    document.getElementById('qkInviteBigQr').innerHTML = art;
    document.getElementById('qkInviteBigCode').textContent = code;
    document.getElementById('qkInviteBigUrl').textContent = (location.host + location.pathname.replace(/index\.html$/, '')).replace(/\/$/, '');
    const open = on => { big.hidden = !on; };
    document.getElementById('qkInviteQr').onclick = () => open(true);
    document.getElementById('qkInviteOpen').onclick = () => open(true);
    big.onclick = () => open(false);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
    const copy = document.getElementById('qkInviteCopy');
    copy.onclick = async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(url); ok = true; } catch (_) {}
      if (!ok) root.prompt?.('Link kopieren:', url);
      else { copy.textContent = 'Kopiert ✓'; setTimeout(() => { copy.textContent = 'Link kopieren'; }, 1600); }
    };
    document.getElementById('btnStart')?.addEventListener('click', () => open(false));
  }
  root.QuizKartJoin = Object.freeze({ invited, show, link });
})(globalThis);
