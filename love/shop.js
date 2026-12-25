/* 官網共用：頁首、選單、購物車。購物車只存在客人自己的手機／電腦裡，7 天沒動或送出後就清掉 */
(() => {
  const KEY = 'xd_cart_v1', DAYS = 7;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const nt = n => 'NT$' + Number(n).toLocaleString('en-US');
  let mem = null;
  const blank = () => ({ items: [], who: {}, pay: null, t: Date.now() });
  const read = () => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && Array.isArray(d.items) && Date.now() - d.t < DAYS * 864e5) return d;
    } catch (e) { if (mem) return mem; }
    return mem && !store ? mem : blank();
  };
  let store = true;
  const write = d => {
    d.t = Date.now(); mem = d;
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { store = false; }
    paint();
  };
  const paint = () => {
    const n = read().items.length;
    document.querySelectorAll('.xcart').forEach(a => {
      a.setAttribute('aria-label', '購物車，' + n + ' 項');
      a.querySelector('b').textContent = n; a.querySelector('b').hidden = !n;
    });
  };
  const ICON = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12.5H6L5 8z"/><path d="M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/></svg>';
  const cartLink = () => `<a class="xcart" href="cart.html">${ICON}<b hidden></b></a>`;

  function added(it) {
    let d = document.getElementById('xadd');
    if (!d) { d = document.createElement('dialog'); d.id = 'xadd'; document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
    d.innerHTML = `<h2>已加入購物車</h2><p>${esc(it.title)}<br>${it.quote ? esc(it.priceText) : nt(it.price)}</p><div><button type="button" class="xo">繼續逛</button><a class="xb" href="cart.html">去結帳</a></div>`;
    d.querySelector('.xo').onclick = () => { d.close(); if (it.type !== 'goods') location.href = 'index.html#price'; };
    d.showModal();
  }

  /* 幣別：只多顯示「約多少」，實際都收台幣。匯率每天更新，抓不到就只顯示台幣 */
  const CUR = { TWD: ['NT$', '新台幣'], HKD: ['HK$', '港幣'], MOP: ['MOP$', '澳門幣'], CNY: ['CN¥', '人民幣'], USD: ['US$', '美金'], SGD: ['S$', '新加坡幣'], MYR: ['RM', '馬來西亞令吉'], EUR: ['€', '歐元'], AUD: ['A$', '澳幣'], JPY: ['JP¥', '日圓'] };
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  let cur = CUR[ls('xd_cur')] ? ls('xd_cur') : 'TWD', rate = null, ask = null;
  const loadRate = () => ask || (ask = (async () => {
    try { const c = JSON.parse(ls('xd_rate')); if (c && Date.now() - c.t < 432e5) return (rate = c.r); } catch (e) {}
    try { const j = await (await fetch('https://open.er-api.com/v6/latest/TWD')).json(); if (j.result === 'success') { rate = j.rates; ls('xd_rate', JSON.stringify({ t: Date.now(), r: rate })); } } catch (e) {}
    if (!rate) ask = null;
  })());
  /* 會顯示換算的價格位置 */
  const SPOT = '#g1 strong,#g2 strong,#g3 strong,#g4 strong,.gd .now,.svc .on-p,.pp .now,.totalbar .a,.tier .price,[data-fx]';
  const conv = () => document.querySelectorAll(SPOT).forEach(el => {
    let s = el.querySelector('.fx');
    const txt = [...el.childNodes].filter(n => n !== s).map(n => n.textContent).join(''), m = txt.match(/\$\s*([\d,]+)/);
    const k = cur !== 'TWD' && rate && rate[cur] && m ? +m[1].replace(/,/g, '') * rate[cur] : 0;
    const out = k ? '約 ' + CUR[cur][0] + (k < 20 && cur !== 'JPY' ? k.toFixed(1) : Math.round(k).toLocaleString('en-US')) : '';
    if (!out) { if (s) s.remove(); return; }
    if (!s) { s = document.createElement('small'); s.className = 'fx'; el.appendChild(s); }
    if (s.textContent !== out) s.textContent = out;
  });
  const setCur = async c => {
    cur = c; ls('xd_cur', c);
    document.querySelectorAll('.xcur>button span').forEach(e => e.textContent = c);
    document.querySelectorAll('.xcur [data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
    if (c !== 'TWD') { await loadRate(); document.querySelectorAll('.xcur .xe').forEach(e => e.hidden = !!rate); }
    conv();
  };
  const curBtn = () => `<div class="xcur"><button type="button" aria-expanded="false" aria-label="選擇幣別"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M15 9c-.5-1.2-1.6-1.7-3-1.7-1.7 0-3 .8-3 2.2 0 3.2 6.2 1.6 6.2 4.900 0 1.5-1.400 2.300-3.2 2.300-1.6 0-2.800-.7-3.2-2M12 5.5v13"/></svg><span>${cur}</span></button>
    <div class="xl">${Object.keys(CUR).map(c => `<button type="button" data-c="${c}" aria-pressed="${c === cur}"><b>${c}</b>${CUR[c][1]}</button>`).join('')}<p>換算金額僅供參考，結帳以新台幣收款。<a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates By Exchange Rate API</a></p><p class="xe" hidden>現在抓不到匯率，先顯示新台幣。</p></div></div>`;
  document.addEventListener('click', e => {
    const box = e.target.closest('.xcur'), c = e.target.closest('.xcur [data-c]');
    document.querySelectorAll('.xcur>button').forEach(b => b.setAttribute('aria-expanded', !!box && b.parentNode === box && !c && (e.target.closest('.xl') ? true : b.getAttribute('aria-expanded') !== 'true')));
    if (c) setCur(c.dataset.c);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.xcur>button').forEach(b => b.setAttribute('aria-expanded', false)); });

  window.SHOP = {
    esc, nt, get: read, set: write,
    add(it) { const d = read(); it.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); d.items.push(it); if (it.who) Object.assign(d.who, it.who); delete it.who; write(d); added(it); },
    remove(id) { const d = read(); d.items = d.items.filter(x => x.id !== id); write(d); },
    clear() { write(blank()); }
  };

  /* 首頁已有自己的頁首，其他頁由這裡產生 */
  const h = document.getElementById('xh');
  if (h) {
    const menu = typeof MENU === 'undefined' ? [] : MENU;
    const url = u => u.startsWith('#') ? 'index.html' + u : u;
    const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '';
    h.innerHTML = `<div class="xbar"><button type="button" id="xbg" aria-label="開啟選單" aria-expanded="false" aria-controls="xnav"><svg width="24" height="18" stroke="currentColor" stroke-width="1.6"><path d="M0 2h24M0 9h24M0 16h24"/></svg></button>
      <a class="xlogo" href="index.html"><img src="img/logo.webp" width="240" height="240" alt=""><div><i>Urban Legend</i><span>小都塔羅占卜</span></div></a><div class="xr">${curBtn()}${cartLink()}</div></div>
      <nav id="xnav" aria-label="主選單">${menu.filter(m => !m.under).map(m => {
        return `<a href="${esc(url(m.url))}"${ext(m.url)}>${m.en ? `<span class="e">${esc(m.en)}</span>` : ''}<span class="z">${esc(m.zh)}</span></a>`;
      }).join('')}</nav>`;
    const b = document.getElementById('xbg');
    b.onclick = () => b.setAttribute('aria-expanded', h.classList.toggle('open'));
  }
  const slot = document.getElementById('cartSlot');
  if (slot) slot.innerHTML = curBtn() + cartLink();
  paint();
  if (cur !== 'TWD') setCur(cur);
  document.addEventListener('DOMContentLoaded', () => { let w; new MutationObserver(() => { if (cur === 'TWD') return; clearTimeout(w); w = setTimeout(conv, 30); }).observe(document.body, { childList: true, subtree: true, characterData: true }); conv(); });
  addEventListener('storage', paint); addEventListener('pageshow', paint);
})();
