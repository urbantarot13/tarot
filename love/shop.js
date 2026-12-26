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

  /* 會員圖示：電腦版在購物車左邊，手機版放在選單最下面 */
  const signed = () => { try { return !!JSON.parse(localStorage.getItem('xd_member_v1')).token; } catch (e) { return false; } };
  const memLink = () => `<a class="xmem" href="member.html" aria-label="${signed() ? '會員' : '會員登入'}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4.2"/><path d="M4 20.5c.8-4 4-6 8-6s7.200 2 8 6"/></svg></a>`;
  const memRow = () => `<a class="xmemr" href="member.html"><span class="e">MEMBER</span><span class="z">${signed() ? '會員' : '會員登入'}</span></a>`;

  /* ── 優惠規則：要改門檻、折多少，只改這裡，滑出來的購物車和結帳頁會一起變 ──
     TIERS：占卜、代燒、水晶，至少兩種一起訂才折（加急費、貔貅、魔法商品不算進門檻）；FREE_SHIP：看折扣後的整筆訂單金額 */
  const TIERS = [{ min: 2999, off: 150 }, { min: 5000, off: 400 }, { min: 8000, off: 800 }], RUSH = 500, FREE_SHIP = 2999;
  const isRead = x => x.type === 'text' || x.type === 'oneon1', needShip = x => x.type === 'crystal' || x.type === 'goods';
  const deal = l => {
    const base = l.reduce((s, x) => s + (isRead(x) ? x.price : x.type === 'candle' ? x.price - (x.rush ? RUSH : 0) : x.type === 'crystal' ? x.price : 0), 0);
    const kinds = [['占卜', 'booking.html#single', isRead], ['蠟燭代燒', 'booking.html#candle', x => x.type === 'candle'], ['靈數水晶', 'crystal.html', x => x.type === 'crystal']];
    const lack = kinds.filter(k => !l.some(k[2])), some = lack.length < 3, combo = lack.length < 2;
    const tier = combo ? TIERS.filter(t => base >= t.min).pop() || null : null;
    return { base, some, lack, combo, tier, off: tier ? tier.off : 0, next: TIERS.find(t => base < t.min) || null };
  };
  /* 再買多少就有優惠的提示：[文字, 進度 0～1, 達成了沒] */
  function nudge(l) {
    const d = deal(l), sum = l.reduce((s, x) => s + x.price, 0) - d.off, out = [];
    if (l.some(needShip) && (read().ship || {}).way !== '海外') out.push(sum >= FREE_SHIP ? ['這筆訂單已經免運', 1, 1] : [`再買 <b>${nt(FREE_SHIP - sum)}</b> 就免運`, sum / FREE_SHIP]);
    if (d.combo && d.next) out.push([`占卜、代燒、水晶再加 <b>${nt(d.next.min - d.base)}</b>，就折 ${nt(d.next.off)}`, d.base / d.next.min]);
    else if (d.some && !d.combo) { const got = TIERS.filter(t => d.base >= t.min).pop(), t = got || d.next; out.push([`加一項${d.lack.map(k => `<a href="${k[1]}">${k[0]}</a>`).join('或')}，${got ? '' : `合計滿 ${nt(t.min)} `}就折 ${nt(t.off)}`, 0]); }
    return out;
  }

  /* ── 右邊滑出來的購物車 ── */
  const SVC = {   /* 服務類的圖和推薦文字 */
    text: { n: '文字占卜', d: '抽牌看這段關係', p: 'NT$666 起', img: 'img/price/p_single.jpg', url: 'booking.html#single' },
    oneon1: { n: '一對一占卜諮詢', d: '塔羅 × 紫微斗數', p: 'NT$2,680 起', img: 'img/price/p_30.jpg', url: 'booking.html#o30' },
    candle: { n: '蠟燭代燒', d: '小都替你點，不用寄送', p: 'NT$666 起', img: 'img/c_small.jpg', url: 'booking.html#candle' },
    crystal: { n: '靈數水晶手鍊', d: '照你的生日配晶石', p: 'NT$2,088 起', img: 'img/crystal/hero.jpg', url: 'crystal.html' }
  };
  /* 買了什麼就推薦什麼，照順序挑前 4 個還沒買的；@ 開頭是服務，其他是 goods.js 的商品 id */
  const REC = {
    text: ['@candle', 'combo', 'candle', '@crystal', 'spray'], oneon1: ['@candle', 'combo', '@crystal', 'candle', 'spray'],
    candle: ['@text', 'spray', '@crystal', 'diffuser', 'love'], crystal: ['candle', 'spray', '@text', 'diffuser', 'love'],
    goods: ['paper', 'candle', 'combo', 'spray', '@text', 'diffuser', 'love'], none: ['candle', '@text', '@candle', '@crystal']
  };
  const list = () => typeof GOODS === 'undefined' ? [] : GOODS;
  const goodsOf = x => list().find(g => x.title.startsWith(g.name));
  const pic = x => x.type === 'goods' ? (x.img ? 'img/goods/' + x.img + '.jpg' : goodsOf(x) ? 'img/goods/' + goodsOf(x).img + '.jpg' : '') : (SVC[x.type] || {}).img || '';
  /* 預約頁、水晶頁沒有載入商品清單，要用到時才抓；抓不到就只推薦服務 */
  let goodsJs = null;
  const needGoods = () => goodsJs || (goodsJs = typeof GOODS !== 'undefined' ? Promise.resolve() : new Promise(r => { const e = document.createElement('script'); e.src = 'goods.js'; e.onload = e.onerror = r; document.head.appendChild(e); }));
  function recs(l) {
    const out = [];
    for (const k of REC[l.length ? l[l.length - 1].type : 'none'] || REC.none) {
      if (k[0] === '@') { const t = k.slice(1); if (!l.some(x => x.type === t)) out.push(SVC[t]); continue; }
      const g = list().find(g => g.id === k);
      if (g && !l.some(x => x.type === 'goods' && goodsOf(x) === g)) out.push({ n: g.name, d: g.sub, p: nt(g.price[0][0]) + (g.price[1] ? ' 起' : ''), img: 'img/goods/' + g.img + '.jpg', url: 'goods.html#' + g.id });
    }
    return out.slice(0, 4);
  }
  let side = null, fresh = null, dup = 0;
  function drawSide() {
    const l = read().items, r = recs(l), off = deal(l).off, sum = l.reduce((s, x) => s + x.price, 0) - off, top = side.querySelector('.xs-b') ? side.querySelector('.xs-b').scrollTop : 0;
    side.innerHTML = `<div class="xs-h"><h2>${dup ? '這一項已經在購物車' : fresh ? '已加入購物車' : '購物車'}</h2><button type="button" class="xs-x" aria-label="關閉購物車"><svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l12 12M16 4L4 16"/></svg></button></div>
      <div class="xs-b">${l.length && read().pay && read().pay.no ? '<p class="xs-n">付款完成後，要到結帳頁按「送出給小都」，訂單才算完成。</p>' : ''}${l.length ? '<ul>' + l.map(x => `<li><img src="${esc(pic(x))}" alt="" width="88" height="88"><div><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p><b data-fx>${x.quote ? esc(x.priceText) : nt(x.price)}</b></div><button type="button" class="xs-d" data-id="${esc(x.id)}" aria-label="刪除 ${esc(x.title)}"><svg width="14" height="14" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l12 12M16 4L4 16"/></svg></button></li>`).join('') + '</ul>' : '<p class="xs-e">購物車還是空的。</p>'}
      ${r.length ? `<h2 class="xs-r">你可能會喜歡</h2><ul>${r.map(x => `<li><a href="${x.url}"><img src="${x.img}" alt="" width="88" height="88"><div><h3>${esc(x.n)}</h3><p>${esc(x.d)}</p><b data-fx>${x.p}</b></div></a></li>`).join('')}</ul>` : ''}</div>
      <div class="xs-f">${l.length ? nudge(l).map(([t, p, ok]) => `<div class="xs-t${ok ? ' ok' : ''}">${t}${p ? `<i><i style="width:${Math.round(p * 100)}%"></i></i>` : ''}</div>`).join('') + (off ? `<p class="xs-o"><span>滿額折扣</span><span>−${nt(off)}</span></p>` : '') + `<p><span>小計${l.some(x => x.quote) ? '（貔貅另計）' : ''}</span><b data-fx>${nt(sum)}</b></p>${l.some(needShip) && !nudge(l).some(x => x[2]) ? '<small>運費在結帳頁計算。</small>' : ''}<a class="xs-go" href="cart.html">訂單結帳</a>` : ''}<button type="button" class="xs-c">繼續逛</button></div>`;
    side.querySelector('.xs-b').scrollTop = top;
    if (cur !== 'TWD') conv();
  }
  function openSide(it, again) {
    if (!side) {
      side = document.createElement('dialog'); side.id = 'xside'; side.setAttribute('aria-label', '購物車'); document.body.appendChild(side);
      side.addEventListener('click', e => {
        const d = e.target.closest('.xs-d');
        if (d) { fresh = null; dup = 0; window.SHOP.remove(d.dataset.id); drawSide(); side.querySelector('.xs-x').focus(); return; }
        if (e.target.closest('.xs-c')) { const f = fresh; side.close(); if (f && f.type !== 'goods') location.href = 'index.html#price'; return; }
        const a = e.target.closest('a');
        if (a && a.hash && a.pathname === location.pathname && /booking/.test(a.pathname)) { e.preventDefault(); location.href = a.pathname + '?t=' + Date.now() + a.hash; return; }   /* 同一頁換服務，要重新載入才會跳到那一項 */
        if (e.target === side || e.target.closest('.xs-x') || e.target.closest('a')) side.close();
      });
      side.addEventListener('close', () => { fresh = null; });
    }
    fresh = it || null; dup = again || 0; drawSide(); if (!side.open) side.showModal(); side.querySelector('.xs-b').scrollTop = 0;
    if (typeof GOODS === 'undefined') needGoods().then(() => { if (side.open) drawSide(); });
  }
  /* 點購物車圖示也是滑出來；已經在結帳頁就不用 */
  if (!/\/cart(\.html)?$/.test(location.pathname)) document.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !e.target.closest('.xcart')) return;
    e.preventDefault(); openSide();
  });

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
    esc, nt, pic, deal, memRow, TIERS, FREE_SHIP, get: read, set: write,
    add(it) {
      const d = read();
      /* 同一份占卜、代燒內容已經在購物車，就不重複加 */
      if (['text', 'oneon1', 'candle'].includes(it.type) && d.items.some(x => x.msg === it.msg)) return openSide(it, 1);
      it.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const f = dropDraft(it.type); if (f) it.form = f;
      /* 訂購人姓名用第一次填的，後面幫別人買也不會蓋掉；結帳頁可以改 */
      if (it.who) { const n = d.who.name; Object.assign(d.who, it.who); if (n) d.who.name = n; } delete it.who;
      d.items.push(it); write(d); openSide(it);
    },
    /* 刪掉時把寫過的字還回問卷，客人可以改完再加一次 */
    remove(id) { const d = read(), x = d.items.find(x => x.id === id); if (x && x.form) keep({ ...x.form, ...draft() }); d.items = d.items.filter(x => x.id !== id); write(d); },
    clear() { write(blank()); }
  };

  /* 問卷填到一半離開也會留著（只存在客人自己的裝置，7 天）；加入購物車後就清掉那一份 */
  const DK = 'xd_draft_v1', FORM = { text: /^t-/, candle: /^f[A-Z]/, crystal: /^(oname|owrist|onote)$/ };
  const draft = () => { try { const d = JSON.parse(ls(DK)); if (d && d.v && Date.now() - d.t < DAYS * 864e5) return d.v; } catch (e) {} return {}; };
  const keep = v => ls(DK, JSON.stringify({ t: Date.now(), v }));
  function dropDraft(type) { const v = draft(), r = FORM[type], o = {}; if (r) for (const k in v) if (r.test(k)) { o[k] = v[k]; delete v[k]; } if (Object.keys(o).length) { keep(v); return o; } }
  if (/\/(booking|crystal)(\.html)?$/.test(location.pathname)) {
    const mine = e => e && e.matches && e.matches('input,textarea,select') && Object.values(FORM).some(r => r.test(e.id));
    const save = e => { if (mine(e.target)) { const v = draft(); v[e.target.id] = e.target.value; keep(v); } };
    addEventListener('input', save); addEventListener('change', save);
    addEventListener('DOMContentLoaded', () => {
      for (const [k, x] of Object.entries(draft())) {
        const e = document.getElementById(k);
        if (mine(e) && x && !e.value) { e.value = x; e.dispatchEvent(new Event(e.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); }
      }
    });
  }

  /* 首頁已有自己的頁首，其他頁由這裡產生 */
  const h = document.getElementById('xh');
  if (h) {
    const menu = typeof MENU === 'undefined' ? [] : MENU;
    const url = u => u.startsWith('#') ? 'index.html' + u : u;
    const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '';
    h.innerHTML = `<div class="xbar"><button type="button" id="xbg" aria-label="開啟選單" aria-expanded="false" aria-controls="xnav"><svg width="24" height="18" stroke="currentColor" stroke-width="1.6"><path d="M0 2h24M0 9h24M0 16h24"/></svg></button>
      <a class="xlogo" href="index.html"><img src="img/logo.webp" width="240" height="240" alt=""><div><i>Urban Legend</i><span>小都塔羅占卜</span></div></a><div class="xr">${curBtn()}${memLink()}${cartLink()}</div></div>
      <nav id="xnav" aria-label="主選單">${menu.filter(m => !m.under).map(m => {
        return `<a href="${esc(url(m.url))}"${ext(m.url)}>${m.en ? `<span class="e">${esc(m.en)}</span>` : ''}<span class="z">${esc(m.zh)}</span></a>`;
      }).join('')}${memRow()}</nav>`;
    const b = document.getElementById('xbg');
    b.onclick = () => b.setAttribute('aria-expanded', h.classList.toggle('open'));
  }
  const slot = document.getElementById('cartSlot');
  if (slot) slot.innerHTML = curBtn() + memLink() + cartLink();
  paint();
  if (cur !== 'TWD') setCur(cur);
  document.addEventListener('DOMContentLoaded', () => { let w; new MutationObserver(() => { if (cur === 'TWD') return; clearTimeout(w); w = setTimeout(conv, 30); }).observe(document.body, { childList: true, subtree: true, characterData: true }); conv(); });
  addEventListener('storage', paint); addEventListener('pageshow', paint);
})();
