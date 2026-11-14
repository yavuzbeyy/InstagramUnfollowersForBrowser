


/**
 * Instagram Unfollowers v3 — Bağımsız Console Edition (Kasım 2026)
 * KULLANIM: www.instagram.com üzerinde oturum aç > F12 > Console > kodu yapıştır.
 * Harici JS/CSS veya uzak sunucu yüklemez; istekler yalnızca instagram.com'a gider.
 * Instagram'ın belgelenmemiş web API'si değişirse çalışmayabilir.
 * Hesabındaki işlemleri kendi sorumluluğunda yap. Hız sınırları / geçici kısıtlar olabilir.
 *
 * Önemli düzeltmeler:
 * - Ölü query_hash yerine followers/following REST ve iki aşamalı karşılaştırma.
 * - Kasım 2026 istemci başlıkları; JSON/HTML yanıt kontrolü.
 * - Sınırlı ve gecikmeli tekrar deneme; sonsuz döngü yok.
 * - Eksik taramada toplu unfollow devre dışı.
 * - Takipten çıkarma sonucunu Instagram yanıtıyla doğrulama.
 * - Preact runtime ve koşullu hook hataları kaldırıldı.
 */
(() => {
  'use strict';

  if (location.hostname !== 'www.instagram.com') {
    alert('Bu araç yalnızca https://www.instagram.com üzerinde çalışır.');
    return;
  }

  const PREVIOUS = '__IG_UNFOLLOWERS_V3__';
  try { window[PREVIOUS]?.destroy(); } catch (e) { console.warn(e); }

  const getCookie = name => {
    const item = document.cookie.split('; ').find(c => c.startsWith(name + '='));
    return item ? decodeURIComponent(item.slice(name.length + 1)) : null;
  };
  const viewerId = getCookie('ds_user_id');
  if (!viewerId || !/^\d+$/.test(viewerId)) {
    alert('Instagram oturumun algılanamadı. Hesabına giriş yapıp sayfayı yenile.');
    return;
  }

  const CONFIG = {
    appId: '936619743392459',
    asbdId: '359341', // Instagram değiştirirse Network panelinden doğrula.
    pageSize: 50,
    pageCap: 2000,
    uiPerPage: 50,
    retryDelaysMs: [30000, 60000],
    requestDelayMs: 1400,
    longBreakEvery: 15,
    longBreakMs: 12000,
    unfollowDelayMs: 5000,
    unfollowBreakEvery: 5,
    unfollowBreakMs: 300000
  };
  const PIC_MARKERS = [
    '44884218_345707102882519_2446069589734326272_n',
    '464760996_1254146839119862_3605321457742435801_n'
  ];
  const KEY = `igu_v3_${viewerId}_`;
  const cacheKey = KEY + 'scan';
  const whitelistKey = KEY + 'whitelist';
  const blockedKey = KEY + 'blocked_until';
  const webSessionId = Array.from({ length: 3 }, () => Math.random().toString(36).slice(2, 8).padEnd(6, '0')).join(':');
  let claim = (() => { try { return sessionStorage.getItem('www-claim-v2') || '0'; } catch { return '0'; } })();
  let sessionTokens = null;
  let controller = null;
  let destroyed = false;

  const state = {
    phase: 'idle', paused: false, scanned: false, pct: 0,
    message: 'Taramaya hazır.', error: '', followingCount: 0, followersCount: 0,
    results: [], selected: new Set(), whitelist: new Set(), tab: 'normal',
    only: 'notback', page: 1, query: '',
    filters: { verified: true, private: true, avatarless: true },
    log: [], logVisible: 'all',
    settings: { requestDelayMs: CONFIG.requestDelayMs, unfollowDelayMs: CONFIG.unfollowDelayMs }
  };
  const readJson = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  const writeJson = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.warn('Storage unavailable', e); } };
  const savedWhitelist = readJson(whitelistKey, null);
  if (Array.isArray(savedWhitelist)) {
    state.whitelist = new Set(savedWhitelist.map(String));
  } else {
    // Eski sürümün whitelist kaydını bir kez yeni, hesaba özel alana taşı.
    const old = readJson('iu_whitelisted-results', []);
    if (Array.isArray(old)) state.whitelist = new Set(old.map(x => String(x?.id ?? '')).filter(Boolean));
    writeJson(whitelistKey, [...state.whitelist]);
  }
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const normalize = s => String(s ?? '').trim().toLowerCase();
  const isAvatarless = u => !u.profile_pic_url || PIC_MARKERS.some(marker => u.profile_pic_url.includes(marker));
  const fmt = n => Number(n).toLocaleString('tr-TR');
  const blockedUntil = () => Number(readJson(blockedKey, 0)) || 0;
  const sleep = (ms, signal) => new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException('İşlem durduruldu', 'AbortError'));
    const timer = setTimeout(() => { signal?.removeEventListener('abort', abort); resolve(); }, ms);
    const abort = () => { clearTimeout(timer); reject(new DOMException('İşlem durduruldu', 'AbortError')); };
    signal?.addEventListener('abort', abort, { once: true });
  });
  const ensureNotAborted = signal => { if (signal?.aborted || destroyed) throw new DOMException('İşlem durduruldu', 'AbortError'); };
  function headers(extra = {}) {
    const csrf = getCookie('csrftoken');
    return {
      'Accept': '*/*',
      'X-Requested-With': 'XMLHttpRequest',
      'X-IG-App-ID': CONFIG.appId,
      'X-ASBD-ID': CONFIG.asbdId,
      'X-IG-WWW-Claim': claim,
      'X-Web-Session-ID': webSessionId,
      ...(csrf ? { 'X-CSRFToken': csrf } : {}),
      ...extra
    };
  }
  function updateClaim(res) {
    const next = res.headers.get('x-ig-set-www-claim');
    if (next) {
      claim = next;
      try { sessionStorage.setItem('www-claim-v2', next); } catch {}
    }
  }
  class ApiError extends Error {
    constructor(message, status = 0, transient = false, blocked = false) {
      super(message);
      this.name = 'ApiError'; this.status = status; this.transient = transient; this.blocked = blocked;
    }
  }
  function failedApiStatus(data) {
    return /feedback_required|checkpoint|rate.limit|try.again.later|please.wait|action.blocked/i.test(
      [data?.message, data?.error, data?.error_type, JSON.stringify(data?.errors ?? '')].join(' ')
    );
  }
  async function jsonRequest(url, opts = {}) {
    const res = await fetch(url, {
      method: opts.method || 'GET',
      credentials: 'same-origin',
      headers: headers(opts.headers || {}),
      body: opts.body,
      signal: opts.signal,
      redirect: 'follow'
    });
    updateClaim(res);
    const contentType = res.headers.get('content-type') || '';
    const raw = await res.text();
    let data;
    try {
      if (!/json/i.test(contentType) || /^\s*</.test(raw)) throw new Error('HTML received');
      data = JSON.parse(raw.replace(/^for\s*\(;;\);\s*/, ''));
    } catch {
      throw new ApiError(
        `Instagram JSON yerine başka yanıt döndü (HTTP ${res.status}, ${contentType || 'Content-Type yok'}, ${res.url}). ` +
        `Olası neden: geçici kısıtlama veya değişen API.`,
        res.status, res.status !== 401 && res.status !== 403, res.status === 429
      );
    }
    const blocked = res.status === 429 || data?.spam === true || failedApiStatus(data);
    if (!res.ok || data?.status === 'fail' || data?.errors || data?.error) {
      throw new ApiError(
        `Instagram isteği reddetti (HTTP ${res.status}): ${String(data?.message || JSON.stringify(data)).slice(0, 230)}`,
        res.status, blocked || res.status >= 500, blocked
      );
    }
    return data;
  }
  const listUrl = (kind, cursor) => {
    const params = new URLSearchParams({ count: String(CONFIG.pageSize), search_surface: 'follow_list_page' });
    if (cursor) params.set('max_id', cursor);
    return `/api/v1/friendships/${viewerId}/${kind}/?${params}`;
  };
  async function getPage(kind, cursor, signal) {
    const data = await jsonRequest(listUrl(kind, cursor), { signal });
    if (!Array.isArray(data?.users)) throw new ApiError(`${kind} listesi beklenen biçimde gelmedi.`, 200);
    if (data.has_more === true && !data.next_max_id) throw new ApiError(`${kind} devam imleci eksik: tarama tamamlanmadı.`, 200);
    if (data.has_more === true && data.users.length === 0) throw new ApiError(`${kind} boş sayfa döndü: tarama tamamlanmadı.`, 200);
    return data;
  }
  const idsOf = u => [u?.pk_id, u?.pk, u?.id].filter(x => x !== undefined && x !== null && String(x).trim()).map(String);
  function toUser(raw) {
    const ids = idsOf(raw);
    return {
      id: ids[0] || '', ids,
      username: String(raw.username || ''),
      full_name: String(raw.full_name || ''),
      profile_pic_url: String(raw.profile_pic_url || ''),
      is_private: raw.is_private === true,
      is_verified: raw.is_verified === true,
      follows_viewer: false
    };
  }

  // Kod sayfanın React uygulamasına dokunmaz: Shadow DOM üzerinde bağımsız çalışır.
  const container = document.createElement('div');
  container.id = 'igu-v3-overlay';
  container.style.cssText = 'position:fixed;inset:0;z-index:2147483647;';
  document.documentElement.appendChild(container);
  const shadow = container.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = `
    :host{all:initial} *{box-sizing:border-box} .app{height:100vh;background:#0e1015;color:#e8ebf3;font:14px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;display:flex;flex-direction:column}
    button,input,select{font:inherit} button{cursor:pointer;border:1px solid #333a48;border-radius:9px;color:#e9eef7;background:#252b38;padding:9px 12px}button:hover:not(:disabled){background:#333e51}button:disabled{opacity:.43;cursor:not-allowed} button.primary{background:#00adb8;color:#081116;border-color:#00adb8;font-weight:750}button.primary:hover{background:#31d6dd}button.danger{background:#a72533;border-color:#ac3440;color:white;font-weight:700}button.ghost{background:transparent}
    .top{display:flex;align-items:center;gap:12px;padding:12px 20px;border-bottom:1px solid #272c39;min-height:66px;flex-wrap:wrap}.brand{font-weight:800;font-size:18px;white-space:nowrap}.brand span{color:#33d0d6}.sub{font-size:12px;color:#8c98aa}.grow{flex:1}.main{flex:1;min-height:0;display:flex}.side{width:280px;overflow:auto;background:#141924;padding:18px;border-right:1px solid #252d3b;display:flex;flex-direction:column;gap:13px}.content{flex:1;min-width:0;overflow:auto;padding:20px;max-width:1150px}.kpis{display:grid;grid-template-columns:repeat(4,minmax(110px,1fr));gap:12px;margin:0 0 18px}.kpi{background:#19202d;border:1px solid #2a3445;border-radius:12px;padding:12px}.kpi b{font-size:25px;display:block;color:#f5f8ff}.kpi span{font-size:12px;color:#aab4c5}.field{border:1px solid #3c4758;background:#202734;color:#fff;border-radius:8px;padding:9px;width:100%;min-width:0}.field:focus{outline:2px solid #18c0ca}.label{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.08em;font-weight:750;color:#8b9db7;margin-bottom:3px}.check{display:flex;align-items:center;gap:8px;margin:4px 0;cursor:pointer}.check input{accent-color:#14bfc9;width:16px;height:16px}.group{border-bottom:1px solid #2b3341;padding-bottom:14px}.muted{color:#96a3b5;font-size:12px}.alert{border:1px solid #455266;background:#1a2535;border-radius:10px;padding:11px 13px;margin-bottom:14px;white-space:pre-wrap}.alert.error{background:#38212a;border-color:#914553;color:#ffd5dc}.alert.ok{background:#17342d;border-color:#346b58;color:#b7f7ce}progress{width:100%;height:6px;accent-color:#10cdd2;display:block;margin-top:8px}.row{display:flex;align-items:center;gap:9px;flex-wrap:wrap}.tabs{display:flex;gap:7px;margin-bottom:14px}.tabs button.active{border-color:#18c4cc;background:#173f49;color:#9deff2}.user{display:flex;align-items:center;gap:12px;padding:10px;border-bottom:1px solid #252c3a}.user:hover{background:#1c2532}.avatar{width:44px;height:44px;flex-shrink:0;border-radius:50%;border:1px solid #465062;object-fit:cover;background:#2a3344;cursor:pointer}.avatar-fallback{display:grid;place-items:center;font-weight:700;color:#aec5e6}.user-text{min-width:0;flex:1}.username{font-size:14px;font-weight:750;text-decoration:none;color:#eaf4ff}.username:hover{color:#2ad4dd}.fullname{font-size:12px;color:#98a4b8;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tag{font-size:11px;color:#93dcb6;border:1px solid #4b715f;border-radius:20px;padding:2px 8px}.tag.blue{border-color:#4775a5;color:#80b8ef}.tag.orange{border-color:#83682c;color:#f3ce85}.selector{width:18px;height:18px;accent-color:#14bfc9}.empty{text-align:center;color:#9ca8ba;padding:65px 12px}.pager{display:flex;align-items:center;justify-content:center;gap:10px;margin:20px 0}.footer{border-top:1px solid #252d38;padding:8px 20px;display:flex;justify-content:space-between;gap:14px;color:#8290a3;font-size:11px}.log{padding:9px 11px;border-bottom:1px solid #293241;font-size:13px}.log.good{color:#9bdfbd}.log.bad{color:#ff9fac} .hint{color:#b6c0d0;line-height:1.7;max-width:720px}.hint b{color:#fff} .status-pill{background:#183742;color:#9cecf0;border-radius:7px;padding:5px 9px;font-size:12px}
    @media(max-width:800px){.main{flex-direction:column}.side{width:auto;max-height:39vh;border-right:none;border-bottom:1px solid #273040}.content{padding:12px}.kpis{grid-template-columns:repeat(2,minmax(110px,1fr))}.top{padding:10px}.brand{font-size:15px}.footer{display:none}}
  `;
  shadow.appendChild(style);
  const app = document.createElement('div');
  app.className = 'app';
  shadow.appendChild(app);

  function visible() {
    return state.results
      .filter(u => (state.tab === 'whitelist') === state.whitelist.has(u.id))
      .filter(u => state.only === 'all' || (state.only === 'notback' ? !u.follows_viewer : u.follows_viewer))
      .filter(u => state.filters.verified || !u.is_verified)
      .filter(u => state.filters.private || !u.is_private)
      .filter(u => state.filters.avatarless || !isAvatarless(u))
      .filter(u => !state.query || normalize(u.username).includes(normalize(state.query)) || normalize(u.full_name).includes(normalize(state.query)))
      .sort((a, b) => a.username.localeCompare(b.username, 'tr'));
  }
  const isBusy = () => state.phase === 'scanning' || state.phase === 'unfollowing';
  const pageOf = (users, page) => users.slice((page - 1) * CONFIG.uiPerPage, page * CONFIG.uiPerPage);
  const checked = b => b ? 'checked' : '';
  function render({ focusSearch = false } = {}) {
    if (destroyed) return;
    const users = visible();
    const maxPage = Math.max(1, Math.ceil(users.length / CONFIG.uiPerPage));
    state.page = Math.max(1, Math.min(maxPage, state.page));
    const pageUsers = pageOf(users, state.page);
    const nonfollowers = state.results.filter(x => !x.follows_viewer).length;
    const done = state.scanned && !isBusy();
    const pageAllSelected = pageUsers.length > 0 && pageUsers.every(x => state.selected.has(x.id));
    const allSelected = users.length > 0 && users.every(x => state.selected.has(x.id));
    const available = state.scanned && !isBusy();
    const statusClass = state.error ? 'error' : done ? 'ok' : '';
    const avatar = u => u.profile_pic_url && /^https:\/\//.test(u.profile_pic_url)
      ? `<img class="avatar" src="${esc(u.profile_pic_url)}" alt="" loading="lazy" data-action="whitelist" data-id="${esc(u.id)}" title="Whitelist aç/kapat">`
      : `<span class="avatar avatar-fallback" data-action="whitelist" data-id="${esc(u.id)}" title="Whitelist aç/kapat">${esc(u.username.slice(0, 1).toUpperCase())}</span>`;
    app.innerHTML = `
      <header class="top">
        <div><div class="brand">Instagram <span>Unfollowers v3</span></div><div class="sub">Yerel arayüz · Hesap ID: ${esc(viewerId)} · API Kasım 2026</div></div>
        <span class="status-pill">${esc(state.phase === 'scanning' ? 'Taranıyor' : state.phase === 'unfollowing' ? 'Takipten çıkarılıyor' : done ? 'Tamamlandı' : 'Hazır')}</span>
        <div class="grow"></div>
        <button data-action="export" ${available ? '' : 'disabled'}>CSV indir</button>
        <button data-action="copy" ${available ? '' : 'disabled'}>Listeyi kopyala</button>
        <button data-action="close" class="ghost" title="Instagram'a dön">✕ Kapat</button>
      </header>
      <section class="main">
        <aside class="side">
          <div class="group">
            <div class="label">Tarama</div>
            <button data-action="scan" class="primary" style="width:100%" ${isBusy() ? 'disabled' : ''}>${state.scanned ? 'Yeniden tara' : 'RUN · Taramayı başlat'}</button>
            <div class="row" style="margin-top:8px">
              <button data-action="pause" ${isBusy() ? '' : 'disabled'}>${state.paused ? '▶ Devam' : 'Ⅱ Duraklat'}</button>
              <button data-action="cancel" ${isBusy() ? '' : 'disabled'}>■ İptal</button>
            </div>
            <progress value="${state.pct}" max="100"></progress>
            <div class="muted">${state.pct}% · ${esc(state.message)}</div>
          </div>
          <div class="group">
            <div class="label">Kullanıcı filtresi</div>
            <select class="field" data-change="only" ${available ? '' : 'disabled'}>
              <option value="notback" ${state.only === 'notback' ? 'selected' : ''}>Beni takip etmeyenler</option>
              <option value="back" ${state.only === 'back' ? 'selected' : ''}>Karşılıklı takip</option>
              <option value="all" ${state.only === 'all' ? 'selected' : ''}>Takip ettiklerimin tümü</option>
            </select>
            <label class="check"><input type="checkbox" data-filter="verified" ${checked(state.filters.verified)} ${available ? '' : 'disabled'}> Doğrulanmış hesapları göster</label>
            <label class="check"><input type="checkbox" data-filter="private" ${checked(state.filters.private)} ${available ? '' : 'disabled'}> Gizli hesapları göster</label>
            <label class="check"><input type="checkbox" data-filter="avatarless" ${checked(state.filters.avatarless)} ${available ? '' : 'disabled'}> Fotoğrafsız hesapları göster</label>
          </div>
          <div class="group">
            <div class="label">Seçim</div>
            <label class="check"><input type="checkbox" data-select="page" ${checked(pageAllSelected)} ${available ? '' : 'disabled'}> Bu sayfadakilerin tümü</label>
            <label class="check"><input type="checkbox" data-select="all" ${checked(allSelected)} ${available ? '' : 'disabled'}> Filtredekilerin tümü</label>
            <div class="muted">${fmt(state.selected.size)} kişi seçili</div>
            <button class="danger" style="width:100%;margin-top:9px" data-action="unfollow" ${available && state.selected.size ? '' : 'disabled'}>UNFOLLOW (${fmt(state.selected.size)})</button>
            <div class="muted" style="margin-top:7px">Onay verilmeden hiçbir hesap takipten çıkarılmaz. Başarısız işlemde kuyruk durur.</div>
          </div>
          <div class="group">
            <div class="label">İstek aralıkları</div>
            <label class="muted">Tarama istek arası (ms)</label>
            <input type="number" min="1000" max="15000" step="100" class="field" data-setting="requestDelayMs" value="${state.settings.requestDelayMs}">
            <label class="muted">Takipten çıkarma arası (ms)</label>
            <input type="number" min="4000" max="60000" step="500" class="field" data-setting="unfollowDelayMs" value="${state.settings.unfollowDelayMs}">
          </div>
          <div class="muted">Whitelist için profil fotoğrafına bas. Kaydedilenler yalnızca bu tarayıcıda ve bu hesap için saklanır.</div>
        </aside>
        <main class="content">
          <div class="kpis">
            <div class="kpi"><b>${fmt(state.followingCount)}</b><span>Okunan takip edilen</span></div>
            <div class="kpi"><b>${fmt(state.followersCount)}</b><span>Okunan takipçi</span></div>
            <div class="kpi"><b>${state.scanned ? fmt(nonfollowers) : '—'}</b><span>Geri takip etmeyen</span></div>
            <div class="kpi"><b>${fmt(users.length)}</b><span>Görüntülenen</span></div>
          </div>
          <div class="alert ${statusClass}">${esc(state.error || state.message || 'Hazır.')} ${state.scanned ? '· Tam tarama doğrulandı.' : ''}</div>
          ${!state.scanned ? `<div class="hint">
            <p><b>Nasıl çalışır?</b> Önce seni takip edenlerin tamamını, sonra senin takip ettiklerinin tamamını okur. İki listeyi kullanıcı ID ve kullanıcı adına göre karşılaştırır.</p>
            <p>Instagram HTML yanıtı, erişim engeli veya eksik sayfa döndürürse taramayı tamamlandı saymaz; toplu takipten çıkarma kullanılamaz.</p>
            <p><b>Not:</b> Bu, Instagram tarafından desteklenen bir uygulama değildir. İstek sınırı veya hesabına geçici işlem kısıtlaması uygulanabilir.</p>
          </div>` : `
            <div class="row" style="margin-bottom:14px">
              <div class="tabs" style="margin-bottom:0">
                <button data-action="tab" data-value="normal" class="${state.tab === 'normal' ? 'active' : ''}">Normal liste</button>
                <button data-action="tab" data-value="whitelist" class="${state.tab === 'whitelist' ? 'active' : ''}">Whitelist (${fmt(state.whitelist.size)})</button>
              </div>
              <div class="grow"></div>
              <input class="field" data-input="search" placeholder="Kullanıcı ara..." value="${esc(state.query)}" style="max-width:250px">
            </div>
            ${pageUsers.length ? pageUsers.map(u => `
              <div class="user">
                ${avatar(u)}
                <div class="user-text">
                  <a class="username" href="/${encodeURIComponent(u.username)}/" target="_blank" rel="noopener noreferrer">${esc(u.username)}</a>
                  <div class="fullname">${esc(u.full_name)}</div>
                </div>
                ${u.is_verified ? '<span class="tag blue">✓ Onaylı</span>' : ''}
                ${u.is_private ? '<span class="tag orange">Gizli</span>' : ''}
                <span class="tag">${u.follows_viewer ? 'Karşılıklı' : 'Takip etmiyor'}</span>
                <input type="checkbox" class="selector" title="Takipten çıkarılacaklar listesine ekle" data-user="${esc(u.id)}" ${checked(state.selected.has(u.id))} ${available ? '' : 'disabled'}>
              </div>`).join('') : `<div class="empty">Bu filtreye uyan hesap yok.</div>`}
            <div class="pager"><button data-action="prev" ${state.page <= 1 ? 'disabled' : ''}>← Önceki</button><span>${state.page} / ${maxPage}</span><button data-action="next" ${state.page >= maxPage ? 'disabled' : ''}>Sonraki →</button></div>
          `}
          ${state.log.length ? `
            <div class="label" style="margin-top:20px">Takipten çıkarma günlüğü</div>
            <div class="row" style="margin:9px 0">
              <button data-action="logfilter" data-value="all">Hepsi</button>
              <button data-action="logfilter" data-value="ok">Başarılı</button>
              <button data-action="logfilter" data-value="failed">Hatalı</button>
            </div>
            ${state.log.filter(x => state.logVisible === 'all' || (state.logVisible === 'ok' ? x.ok : !x.ok)).map(x => `
              <div class="log ${x.ok ? 'good' : 'bad'}">${x.ok ? '✓' : '✕'} ${esc(x.username)} — ${esc(x.message)}</div>
            `).join('')}` : ''}
        </main>
      </section>
      <footer class="footer"><span>İstekler yalnızca www.instagram.com alan adına gönderilir. Harici kod / sunucu yok.</span><span>Kapatarak Instagram'a dönebilirsin.</span></footer>`;
    if (focusSearch) {
      const field = app.querySelector('[data-input="search"]');
      field?.focus();
      const pos = field?.value.length;
      if (field && pos !== undefined) field.setSelectionRange(pos, pos);
    }
  }
  function status(text, error = '') {
    state.message = text;
    state.error = error;
    render();
  }
  function waitMessage(text, ms, signal) {
    status(text);
    return sleep(ms, signal);
  }
  async function pausePoint(signal) {
    while (state.paused) {
      ensureNotAborted(signal);
      await sleep(300, signal);
    }
    ensureNotAborted(signal);
  }
  async function getPageWithRetry(kind, cursor, signal) {
    for (let attempt = 0; ; attempt++) {
      await pausePoint(signal);
      try {
        return await getPage(kind, cursor, signal);
      } catch (err) {
        ensureNotAborted(signal);
        const retryable = err instanceof TypeError || err?.transient === true;
        if (!retryable || attempt >= CONFIG.retryDelaysMs.length) throw err;
        const delay = CONFIG.retryDelaysMs[attempt];
        await waitMessage(`${kind} API yanıtında sorun: ${Math.round(delay / 1000)} saniye sonra yeniden denenecek (${attempt + 1}/${CONFIG.retryDelaysMs.length}).`, delay, signal);
      }
    }
  }
  async function readList(kind, onPage, signal) {
    let cursor = undefined;
    const seenCursors = new Set();
    for (let pageNo = 1; pageNo <= CONFIG.pageCap; pageNo++) {
      await pausePoint(signal);
      const page = await getPageWithRetry(kind, cursor, signal);
      for (const user of page.users) onPage(user);
      render();
      if (page.has_more === false || (!page.next_max_id && page.has_more !== true)) return;
      if (!page.next_max_id || page.users.length === 0 || page.next_max_id === cursor || seenCursors.has(page.next_max_id)) {
        throw new Error(`${kind} sayfalaması tamamlanmadı (tekrarlanan veya eksik cursor).`);
      }
      seenCursors.add(page.next_max_id);
      cursor = page.next_max_id;
      await pausePoint(signal);
      await sleep(state.settings.requestDelayMs + Math.round(Math.random() * 500), signal);
      if (pageNo % CONFIG.longBreakEvery === 0) await waitMessage(`Instagram istekleri yavaşlatılıyor (${CONFIG.longBreakMs / 1000} sn güvenlik arası).`, CONFIG.longBreakMs, signal);
    }
    throw new Error(`${kind}: ${CONFIG.pageCap} sayfalık güvenlik sınırına ulaşıldı. Tarama eksik.`);
  }
  function saveScan() {
    writeJson(cacheKey, { timestamp: Date.now(), results: state.results });
  }
  async function scan() {
    if (isBusy()) return;
    if (blockedUntil() > Date.now()) {
      status('İstekler daha önce kısıtlandı.', `Olası erişim kısıtlaması: ${new Date(blockedUntil()).toLocaleTimeString('tr-TR')} sonrasını bekle.`);
      return;
    }
    if (state.scanned && !confirm('Mevcut sonuçlar silinerek yeni tarama başlatılsın mı?')) return;
    state.phase = 'scanning'; state.paused = false; state.scanned = false; state.pct = 0;
    state.followersCount = 0; state.followingCount = 0; state.results = [];
    state.selected.clear(); state.error = ''; state.log = []; state.page = 1;
    controller = new AbortController();
    const signal = controller.signal;
    const followerIds = new Set(), followerNames = new Set();
    try {
      status('Aşama 1/2: Takipçilerin indiriliyor...');
      await readList('followers', raw => {
        for (const id of idsOf(raw)) followerIds.add(id);
        if (raw?.username) followerNames.add(normalize(raw.username));
        state.followersCount++;
        state.pct = Math.min(49, Math.round(50 * (1 - 1 / (1 + state.followersCount / 150))));
        state.message = `Aşama 1/2: ${fmt(state.followersCount)} takipçi okundu.`;
      }, signal);
      if (state.followersCount === 0) {
        throw new Error('Takipçi listesi sıfır döndü. API eksik yanıt vermiş olabilir; yanlış toplu takipten çıkarma riskine karşı işlem durduruldu.');
      }
      status('Aşama 2/2: Takip ettiklerin indiriliyor...');
      const followings = new Map();
      await readList('following', raw => {
        const user = toUser(raw);
        if (!user.id || !user.username) return;
        user.follows_viewer = user.ids.some(id => followerIds.has(id)) || followerNames.has(normalize(user.username));
        followings.set(user.id, user);
        state.followingCount++;
        state.pct = Math.min(99, 50 + Math.round(50 * (1 - 1 / (1 + state.followingCount / 150))));
        state.message = `Aşama 2/2: ${fmt(state.followingCount)} takip edilen okundu.`;
      }, signal);
      ensureNotAborted(signal);
      state.results = [...followings.values()];
      state.scanned = true; state.phase = 'ready'; state.pct = 100;
      saveScan();
      status(`Tarama tamamlandı: ${fmt(state.followingCount)} takip edilen, ${fmt(state.followersCount)} takipçi. ${fmt(state.results.filter(u => !u.follows_viewer).length)} hesap geri takip etmiyor.`);
    } catch (err) {
      state.phase = 'idle'; state.scanned = false; state.results = []; state.selected.clear();
      state.pct = 0;
      if (err?.name === 'AbortError') {
        status('Tarama iptal edildi. Eksik veriler kullanılmıyor.');
      } else {
        if (err?.blocked || err?.status === 429) writeJson(blockedKey, Date.now() + 10 * 60_000);
        console.error('[IG Unfollowers] Scan failed:', err);
        status('Tarama tamamlanmadı. Takipten çıkarma özelliği kapalı.', String(err?.message || err));
      }
    } finally {
      controller = null;
      render();
    }
  }
  function findFriendshipStatus(x, depth = 0) {
    if (!x || typeof x !== 'object' || depth > 5) return null;
    if (x.friendship_status && typeof x.friendship_status === 'object') return x.friendship_status;
    for (const value of Object.values(x)) {
      const result = findFriendshipStatus(value, depth + 1);
      if (result) return result;
    }
    return null;
  }
  function extractTokens(html) {
    if (!html) return null;
    const dtsg = /"DTSGInitialData",\[\],\{"token":"([^"]+)"/.exec(html)?.[1] || /"dtsg":\{"token":"([^"]+)"/.exec(html)?.[1];
    const lsd = /"LSD",\[\],\{"token":"([^"]+)"/.exec(html)?.[1];
    const revision = /"client_revision":(\d+)/.exec(html)?.[1];
    return dtsg ? { dtsg, lsd, revision } : null;
  }
  async function getSessionTokens(signal) {
    if (sessionTokens) return sessionTokens;
    try {
      if (typeof window.require === 'function') {
        const dtsg = window.require('DTSGInitialData')?.token;
        const lsd = window.require('LSD')?.token;
        const rev = window.require('SiteData')?.client_revision;
        if (dtsg) sessionTokens = { dtsg, lsd, revision: rev ? String(rev) : undefined };
      }
    } catch {}
    if (!sessionTokens) sessionTokens = extractTokens(document.documentElement.innerHTML);
    if (!sessionTokens) {
      const r = await fetch('/', { credentials: 'same-origin', signal });
      if (r.ok) sessionTokens = extractTokens(await r.text());
    }
    return sessionTokens;
  }
  async function verifyNotFollowing(user, signal) {
    const params = new URLSearchParams({ count: '12', query: user.username, search_surface: 'follow_list_page' });
    const data = await jsonRequest(`/api/v1/friendships/${viewerId}/following/?${params}`, { signal });
    if (!Array.isArray(data.users)) return null;
    const exists = data.users.some(x => idsOf(x).includes(user.id) || normalize(x.username) === normalize(user.username));
    return !exists;
  }
  async function unfollowOne(user, signal) {
    const csrf = getCookie('csrftoken');
    if (!csrf) throw new Error('CSRF token bulunamadı. Instagram sayfasını yenile.');
    const tokens = await getSessionTokens(signal);
    if (!tokens?.dtsg) throw new Error('Instagram oturumunun fb_dtsg tokenı bulunamadı. Sayfayı yenile ve tekrar dene.');
    const checksum = '2' + [...tokens.dtsg].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    const form = new URLSearchParams({
      container_module: 'profile',
      nav_chain: 'PolarisProfilePostsTabRoot:profilePage:1:via_cold_start',
      user_id: user.id,
      fb_dtsg: tokens.dtsg,
      jazoest: checksum
    });
    const response = await jsonRequest(`/api/v1/friendships/destroy/${encodeURIComponent(user.id)}/`, {
      method: 'POST', signal, body: form.toString(), headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        ...(tokens.revision ? { 'X-Instagram-AJAX': tokens.revision } : {})
      }
    });
    if (response.status !== 'ok') throw new Error('Takipten çıkarma onaylanmadı: ' + JSON.stringify(response).slice(0, 200));
    const friendship = findFriendshipStatus(response);
    if (friendship?.following === false) return true;
    if (friendship?.following === true || friendship?.outgoing_request === true) throw new Error('Instagram hâlâ takip edildiğini bildiriyor.');
    const verify = await verifyNotFollowing(user, signal);
    if (verify !== true) throw new Error('İşlem sonucu kesin doğrulanamadı; kuyruk güvenlik için durduruldu.');
    return true;
  }
  async function unfollowSelected() {
    if (!state.scanned || isBusy() || !state.selected.size) return;
    if (blockedUntil() > Date.now()) { status('İşlem kısıtlaması sürüyor.', 'Instagram erişim kısıtlaması nedeniyle takipten çıkarma devre dışı.'); return; }
    const queue = state.results.filter(u => state.selected.has(u.id) && !state.whitelist.has(u.id));
    if (!queue.length) { status('Whitelist hesapları takipten çıkarılmıyor.'); return; }
    if (!confirm(`${queue.length} hesabı takipten çıkarmak üzeresin. Bu gerçek Instagram hesabını değiştirir. Devam edilsin mi?`)) return;
    state.phase = 'unfollowing'; state.paused = false; state.error = '';
    controller = new AbortController();
    const signal = controller.signal;
    try {
      for (let i = 0; i < queue.length; i++) {
        await pausePoint(signal);
        const user = queue[i];
        status(`Takipten çıkarılıyor: ${user.username} (${i + 1}/${queue.length})`);
        try {
          await unfollowOne(user, signal);
          state.log.push({ username: user.username, ok: true, message: 'Instagram tarafından doğrulandı.' });
          state.selected.delete(user.id);
          state.results = state.results.filter(x => x.id !== user.id);
          state.followingCount = Math.max(0, state.followingCount - 1);
          saveScan();
        } catch (err) {
          if (err?.name === 'AbortError') throw err;
          state.log.push({ username: user.username, ok: false, message: String(err?.message || err) });
          if (err?.blocked || err?.status === 429) writeJson(blockedKey, Date.now() + 10 * 60_000);
          throw err; // Başarısız / belirsiz işlemin ardından devam etme.
        }
        render();
        if (i < queue.length - 1) {
          await sleep(state.settings.unfollowDelayMs + Math.round(Math.random() * 700), signal);
          if ((i + 1) % CONFIG.unfollowBreakEvery === 0) {
            await waitMessage(`5 takipten çıkarma sonrası ${CONFIG.unfollowBreakMs / 60000} dakikalık ara veriliyor.`, CONFIG.unfollowBreakMs, signal);
          }
        }
      }
      status(`İşlem bitti. Başarıyla takipten çıkarılan: ${state.log.filter(x => x.ok).length}.`);
    } catch (err) {
      if (err?.name === 'AbortError') status('Takipten çıkarma işlemi iptal edildi.');
      else { console.error('[IG Unfollowers] Unfollow failed:', err); status('İşlem güvenlik amacıyla durduruldu.', String(err?.message || err)); }
    } finally {
      state.phase = 'ready'; state.paused = false; controller = null;
      render();
    }
  }
  function downloadCsv() {
    if (!state.scanned) return;
    const csvCell = value => {
      const str = String(value ?? '');
      const safe = /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const rows = [['id', 'username', 'full_name', 'follows_viewer', 'is_private', 'is_verified'],
      ...visible().map(u => [u.id, u.username, u.full_name, u.follows_viewer, u.is_private, u.is_verified])];
    const csv = '\ufeff' + rows.map(row => row.map(csvCell).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'instagram_unfollowers_v3.csv';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  function destroy() {
    destroyed = true;
    try { controller?.abort(); } catch {}
    window.removeEventListener('beforeunload', onBeforeUnload);
    container.remove();
    if (window[PREVIOUS]?.destroy === destroy) delete window[PREVIOUS];
  }
  function onBeforeUnload(e) {
    if (isBusy()) { e.preventDefault(); e.returnValue = ''; }
  }
  window.addEventListener('beforeunload', onBeforeUnload);
  window[PREVIOUS] = { destroy };

  app.addEventListener('click', async event => {
    const el = event.target.closest('[data-action]');
    if (!el || el.disabled) return;
    const action = el.dataset.action;
    if (action === 'close') { if (!isBusy() || confirm('Devam eden işlem iptal edilip Instagram’a dönülsün mü?')) destroy(); return; }
    if (action === 'scan') { scan(); return; }
    if (action === 'unfollow') { unfollowSelected(); return; }
    if (action === 'pause') { state.paused = !state.paused; render(); return; }
    if (action === 'cancel') { controller?.abort(); state.paused = false; return; }
    if (action === 'prev') { state.page--; render(); return; }
    if (action === 'next') { state.page++; render(); return; }
    if (action === 'tab') { state.tab = el.dataset.value; state.page = 1; state.selected.clear(); render(); return; }
    if (action === 'logfilter') { state.logVisible = el.dataset.value; render(); return; }
    if (action === 'whitelist' && state.scanned && !isBusy()) {
      const id = el.dataset.id;
      if (state.whitelist.has(id)) state.whitelist.delete(id); else { state.whitelist.add(id); state.selected.delete(id); }
      writeJson(whitelistKey, [...state.whitelist]); render(); return;
    }
    if (action === 'copy' && state.scanned) {
      const txt = visible().map(u => u.username).join('\n');
      try { await navigator.clipboard.writeText(txt); status(`${fmt(visible().length)} kullanıcı adı panoya kopyalandı.`); }
      catch (e) { status('Pano erişimi başarısız.', String(e)); }
      return;
    }
    if (action === 'export') { downloadCsv(); return; }
  });
  app.addEventListener('input', event => {
    const el = event.target;
    if (el.dataset.input === 'search') {
      state.query = el.value; state.page = 1; state.selected.clear(); render({ focusSearch: true });
    }
  });
  app.addEventListener('change', event => {
    const el = event.target;
    if (el.dataset.change === 'only') { state.only = el.value; state.selected.clear(); state.page = 1; render(); return; }
    if (el.dataset.filter) { state.filters[el.dataset.filter] = el.checked; state.selected.clear(); state.page = 1; render(); return; }
    if (el.dataset.user) {
      const id = el.dataset.user;
      if (el.checked) state.selected.add(id); else state.selected.delete(id);
      render(); return;
    }
    if (el.dataset.select) {
      const users = visible();
      const chunk = el.dataset.select === 'page' ? pageOf(users, state.page) : users;
      for (const user of chunk) el.checked ? state.selected.add(user.id) : state.selected.delete(user.id);
      render(); return;
    }
    if (el.dataset.setting) {
      const name = el.dataset.setting;
      const min = name === 'requestDelayMs' ? 1000 : 4000;
      state.settings[name] = Math.max(min, Math.min(name === 'requestDelayMs' ? 15000 : 60000, Number(el.value) || min));
      render();
    }
  });

  render();
  console.info('[IG Unfollowers v3] Arayüz açıldı. Harici sunucu veya bağımlılık kullanılmıyor.');
})();




