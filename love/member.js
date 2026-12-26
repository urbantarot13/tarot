/* 會員共用：登入狀態只存在客人自己的裝置（30 天），資料都由訂單後台檢查過才給 */
(() => {
  const KEY = 'xd_member_v1', FLOW = 'xd_line_v1';
  const url = () => (location.hostname === 'localhost' && localStorage.getItem('xd_api')) || (typeof ORDER_API === 'undefined' ? '' : ORDER_API);
  const get = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); return d && d.token ? d : null; } catch (e) { return null; } };
  const set = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; } };
  const clear = () => { try { localStorage.removeItem(KEY); } catch (e) {} };
  async function api(o, ms = 30000) {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms); let j;
    try { j = await (await fetch(url(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o), signal: ac.signal })).json(); }
    catch (e) { throw new Error('連線不順，請再試一次'); } finally { clearTimeout(t); }
    if (!j || !j.ok) { if (j && j.login) clear(); throw Object.assign(new Error((j && j.error) || '連線不順，請再試一次'), { login: !!(j && j.login) }); }
    const now = get();
    if (j.token) set({ token: j.token, me: j.me }); else if (j.me && now) set({ ...now, me: j.me });
    return j;
  }
  const rnd = () => [...crypto.getRandomValues(new Uint8Array(20))].map(x => x.toString(16).padStart(2, '0')).join('');
  const canLine = () => typeof LINE_LOGIN_ID !== 'undefined' && !!LINE_LOGIN_ID;
  const back = () => location.origin + location.pathname.replace(/[^/]*$/, 'member.html');
  function line(from) {
    const f = { state: rnd(), nonce: rnd(), from: from || '', t: Date.now() };
    localStorage.setItem(FLOW, JSON.stringify(f));
    location.href = 'https://access.line.me/oauth2/v2.1/authorize?' + new URLSearchParams({ response_type: 'code', client_id: LINE_LOGIN_ID, redirect_uri: back(), state: f.state, nonce: f.nonce, scope: 'openid profile', bot_prompt: 'normal' });
  }
  /* 從 LINE 回來：確認是這個瀏覽器自己發起的登入，才往下走 */
  async function lineBack(q) {
    let f = null; try { f = JSON.parse(localStorage.getItem(FLOW)); localStorage.removeItem(FLOW); } catch (e) {}
    if (q.get('error')) throw new Error(q.get('error') === 'access_denied' ? '你取消了 LINE 登入。' : 'LINE 登入沒有成功，請再試一次。');
    if (!f || f.state !== q.get('state') || Date.now() - f.t > 18e5) throw new Error('LINE 登入換了一個瀏覽器，請在這裡再按一次「用 LINE 登入」。');
    return { ...await api({ action: 'line', code: q.get('code'), nonce: f.nonce }), from: f.from };
  }
  const gift = typeof MEMBER_GIFT === 'undefined' ? 0 : MEMBER_GIFT;
  window.MEMBER = { gift, url, get, clear, api, line, lineBack, canLine };
})();
