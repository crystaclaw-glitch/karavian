(() => {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const stage = $('#stage');
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const chips = (a) => `<div class="chips">${a.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>`;

  /* ---------- daftar halaman ---------- */
  const PAGES = [
    { id: 'profil',       tab: 'profil', label: 'Profile',       fn: cover },
    { id: 'data',         tab: 'profil', label: 'About him',    fn: data },
    { id: 'intro',        tab: 'profil', label: 'Introduction',   fn: intro },
    { id: 'avatar',       tab: 'profil', label: 'Avatar',       fn: avatar },
    { id: 'availability', tab: 'profil', label: 'Availability', fn: avail },
    { id: 'testimoni',    tab: 'testi',  label: 'Testimonials',    fn: testi },
    { id: 'jadwal',       tab: 'jadwal', label: 'Schedule',       fn: jadwal },
    { id: 'rent',         tab: 'rent',   label: 'Rent',         fn: rent }
  ];
    const TABS = [['profil', 'Profil'], ['testi', 'Testimoni'], ['jadwal', 'Jadwal'], ['rent', 'Rent']];
  const BLOBS = [['70%','62%',1.05],['24%','72%',.9],['78%','30%',1.1],['30%','40%',1],['72%','70%',.95],['20%','30%',1.15],['75%','55%',1]];

  let cur = 0;
  const st = { introPage: 0, testiPage: 0, testiView: 'cards', jadwalPage: 0 };

  /* ---------- halaman ---------- */
  function cover() {
    const first = S.name.split(' ')[0].toUpperCase().slice(0, 8).split('');
    while (first.length < 8) first.push('');
    const tiles = first.map((l) => `<div class="tile${l ? '' : ' blank'}">${esc(l)}</div>`).join('') +
      `<div class="tile photo" style="--img:url('${esc(S.photo)}')" role="img" aria-label="Foto ${esc(S.name)}"></div>`;
    const parts = S.name.split(' ');
    return `<section class="page cover">
      <div class="tiles" aria-hidden="false">${tiles}</div>
      <div class="stack">
        <h1 class="heavy name">${parts.map((p) => `<span>${esc(p)}</span>`).join('')}</h1>
        <div class="sub"><span class="thin">talent profile</span><button class="go" data-go="1">Lihat profil ›</button></div>
      </div></section>`;
  }

  function data() {
    return `<section class="page data">
      <div class="bigtiles">
        <div class="bt"><small>MBTI</small><div class="big a">${esc(S.mbti)}</div></div>
        <div class="bt light"><small>Zodiac</small><div class="big b">${esc(S.zodiac)}</div></div>
        <div class="bt light"><small>Family role</small><div class="big c">${esc(S.familyRole)}</div></div>
        <div class="bt"><small>Usia</small><div class="big d">${esc(S.age.split(' ')[0])}</div></div>
      </div>
      <div class="kv">
        <h2 class="thin">the data</h2>
        <dl>
          <div class="row"><dt>Nama</dt><dd>${esc(S.name)}</dd></div>
          <div class="row"><dt>Usia / status</dt><dd>${esc(S.age)}</dd></div>
          <div class="row"><dt>MBTI</dt><dd>${esc(S.mbti)}</dd></div>
          <div class="row"><dt>Zodiac</dt><dd>${esc(S.zodiac)}</dd></div>
          <div class="row"><dt>Relationship type</dt><dd>${chips(S.relationType)}</dd></div>
          <div class="row"><dt>Family role</dt><dd>${esc(S.familyRole)}</dd></div>
          <div class="row"><dt>Love language</dt><dd>${chips(S.loveLanguage)}</dd></div>
        </dl>
      </div></section>`;
  }

  function intro() {
    const mob = innerWidth < 820;
    const per = !mob ? S.intro.length : (stage.clientHeight < 520 ? 2 : 3);
    const pages = Math.max(1, Math.ceil(S.intro.length / per));
    st.introPage = Math.min(st.introPage, pages - 1);
    const view = S.intro.slice(st.introPage * per, st.introPage * per + per);
    return `<section class="page intro">
      <h2 class="thin">get to know me better, ya?</h2>
      <div class="copy">${view.map((p) => `<p>${esc(p)}</p>`).join('')}</div>${mob ? mini('i', S.intro.length, per, st.introPage) : ''}</section>`;
  }

  function avatar() {
    return `<section class="page avatar">
      <div class="main-av" style="--img:url('${esc(S.photo2 || '')}')"><small>Main avatar</small><div class="heavy">${esc(S.mainAvatar)}</div></div>
      <div class="side"><h3 class="thin">side avatars</h3>${chips(S.sideAvatars)}</div></section>`;
  }

  function avail() {
    return `<section class="page avail">
      <h2 class="heavy">avail<br>ability</h2>
      <ul class="list">${S.availability.map((a) => `<li>${esc(a.t)}${a.n ? `<span>${esc(a.n)}</span>` : ''}</li>`).join('')}</ul></section>`;
  }

  function perTesti() { const w = innerWidth; return w < 620 ? 3 : w < 1100 ? 4 : 6; }

  function mini(key, total, per, page) {
    const pages = Math.max(1, Math.ceil(total / per));
    if (pages === 1) return '';
    return `<div class="mini"><button data-pg="${key}:-1" ${page === 0 ? 'disabled' : ''} aria-label="Sebelumnya">‹</button><span>${page + 1} dari ${pages}</span><button data-pg="${key}:1" ${page >= pages - 1 ? 'disabled' : ''} aria-label="Berikutnya">›</button></div>`;
  }

  function testi() {
    const all = S.testimonials.map((t, i) => ({ ...t, i }));
    if (S.testiNewestFirst) all.reverse();
    const per = perTesti();
    const pages = Math.max(1, Math.ceil(all.length / per));
    st.testiPage = Math.min(st.testiPage, pages - 1);
    const view = all.slice(st.testiPage * per, st.testiPage * per + per);
    const seg = S.padlet ? `<div class="seg"><button data-view="cards" aria-pressed="${st.testiView === 'cards'}">Kartu</button><button data-view="padlet" aria-pressed="${st.testiView === 'padlet'}">Padlet</button></div>` : '';
    let body;
    if (S.padlet && st.testiView === 'padlet') {
      body = `<iframe class="frame" src="${esc(S.padlet)}" title="Testimoni di Padlet" loading="lazy" allow="camera;microphone;geolocation;clipboard-write"></iframe>`;
    } else if (!all.length) {
      body = `<div class="cards"><p class="empty">Belum ada testimoni.</p></div>`;
    } else {
      body = `<div class="cards">${view.map((t, k) => `<button class="card${k % 3 === 1 ? ' alt' : ''}" data-t="${t.i}">
        <span class="no">#${String(t.i + 1).padStart(2, '0')}</span>
        ${t.img ? `<img src="${esc(t.img)}" alt="Screenshot testimoni dari ${esc(t.name)}" loading="lazy">` : ''}
        ${t.text ? `<p>${esc(t.text)}</p>` : ''}
        <footer><span style="font-weight:600;font-size:13px">${esc(t.name)}</span><span>${esc(t.date || '')}</span></footer></button>`).join('')}</div>${mini('t', all.length, per, st.testiPage)}`;
    }
    return `<section class="page testi">
      <div class="thead"><h2 class="heavy">testi<sup>${all.length} orang</sup></h2>${seg}</div>${body}</section>`;
  }

  const D = (s) => (s ? new Date(s + 'T00:00:00') : null);
  const fmt = (d) => d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  function jadwal() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const items = S.schedule.map((x) => ({ ...x, s: D(x.start), e: D(x.end) })).sort((a, b) => b.s - a.s);
    const now = items.find((x) => x.s <= today && (!x.e || x.e >= today));
    const per = 5;
    const pages = Math.max(1, Math.ceil(items.length / per));
    st.jadwalPage = Math.min(st.jadwalPage, pages - 1);
    const view = items.slice(st.jadwalPage * per, st.jadwalPage * per + per);
    const when = (x) => x.e ? `${fmt(x.s)} – ${fmt(x.e)}` : (x.end === undefined || x.end === '' ? `Mulai ${fmt(x.s)}` : fmt(x.s));
    const isOut = (s) => /avail|open|free/i.test(s);
    return `<section class="page jadwal">
      <div class="l"><h2 class="heavy">jadwal</h2>
        <div class="now"><small>Status hari ini</small><div class="heavy">${esc(now ? now.status : S.defaultStatus)}</div></div></div>
      <div class="r">
        ${items.length ? `<ul class="sch">${view.map((x) => `<li class="${x.e && x.e < today ? 'past' : ''} ${x === now ? 'cur' : ''}">
          <span class="when">${esc(when(x))}</span><span class="tag${isOut(x.status) ? ' out' : ''}">${esc(x.status)}</span>
          ${x.note ? `<span class="note">${esc(x.note)}</span>` : ''}</li>`).join('')}</ul>` : `<p class="small">Belum ada jadwal.</p>`}
        ${mini('j', items.length, per, st.jadwalPage)}
      </div></section>`;
  }
  function rent() {
    const C = S.contact, link = (o, cls) => `<a class="rbox ${cls}" href="${esc(o.url)}" target="_blank" rel="noopener">
        <span class="rl">${esc(o.label)}${o.note ? ' · ' + esc(o.note) : ''}</span>
        <span class="rh">${esc(o.handle)}</span>
        <span class="rc">${esc(o.cta)} ›</span></a>`;
    return `<section class="page rent">
      <div class="l"><h2 class="heavy">want to <br>rent?</h2>
        <p class="small">Contact the manager on Telegram, or visit the agency channel. Check the schedule first to make sure the date is open.</p>
        <button class="go" data-tab="jadwal">Check schedule ›</button></div>
      <div class="r">${link(C.manager, 'dark')}${link(C.agency, 'line')}</div></section>`;
  }
  /* ---------- render & navigasi ---------- */
  function render() {
    const p = PAGES[cur];
    stage.innerHTML = p.fn();
    stage.scrollTop = 0;
    $('#pos').textContent = `${String(cur + 1).padStart(2, '0')} / ${String(PAGES.length).padStart(2, '0')}`;
    $('#pname').textContent = p.label;
    $('#prev').disabled = cur === 0;
    $('#next').disabled = cur === PAGES.length - 1;
    $('#tabs').innerHTML = TABS.map(([k, l]) => `<button data-tab="${k}" ${p.tab === k ? 'aria-current="page"' : ''}>${l}</button>`).join('');
    const b = BLOBS[cur % BLOBS.length], el = $('#blob');
    el.style.setProperty('--x', b[0]); el.style.setProperty('--y', b[1]); el.style.setProperty('--s', b[2]);
    document.title = `${p.label} · ${S.name}`;
  }
  function fromHash() {
    const i = PAGES.findIndex((p) => '#' + p.id === location.hash);
    cur = i < 0 ? 0 : i; render();
  }
  function go(i) {
    i = Math.max(0, Math.min(PAGES.length - 1, i));
    if (i === cur) return;
    location.hash = PAGES[i].id;
  }

  $('#metaL').innerHTML = `talent profile<br>${esc(S.number)}`;
  $('#metaR').innerHTML = `made by<br>${esc(S.handle)}`;
  $('#prev').onclick = () => go(cur - 1);
  $('#next').onclick = () => go(cur + 1);
  addEventListener('hashchange', fromHash);
  addEventListener('keydown', (e) => {
    if ($('#dlg').open || /input|textarea|iframe/i.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') go(cur + 1);
    if (e.key === 'ArrowLeft') go(cur - 1);
  });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (['testimoni', 'intro'].includes(PAGES[cur].id)) render(); }, 200); });

  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]');
    if (tab) return go(PAGES.findIndex((p) => p.tab === tab.dataset.tab));
    const g = e.target.closest('[data-go]'); if (g) return go(cur + +g.dataset.go);
    const pg = e.target.closest('[data-pg]');
    if (pg) { const [k, d] = pg.dataset.pg.split(':'); st[{ t: 'testiPage', j: 'jadwalPage', i: 'introPage' }[k]] += +d; return render(); }
    const v = e.target.closest('[data-view]'); if (v) { st.testiView = v.dataset.view; return render(); }
    const t = e.target.closest('[data-t]');
    if (t) {
      const x = S.testimonials[+t.dataset.t];
      $('#dbody').innerHTML = `<b>${esc(x.name)}</b><small>${esc(x.date || '')}</small>${x.img ? `<p><img src="${esc(x.img)}" alt=""></p>` : ''}${x.text ? `<p>${esc(x.text)}</p>` : ''}`;
      $('#dlg').showModal();
    }
  });
  $('#dx').onclick = () => $('#dlg').close();
  $('#dlg').addEventListener('click', (e) => { if (e.target === $('#dlg')) $('#dlg').close(); });

  /* ---------- baca testimoni.txt ---------- */
  function parseTesti(txt) {
    return txt.replace(/\r\n?/g, '\n').split(/^\s*={3,}\s*$/m).map((blk) => {
      const lines = blk.split('\n').filter((l) => !/^\s*#/.test(l));
      const o = { name: '', text: '', date: '', img: '' };
      let i = 0;
      while (i < lines.length && !lines[i].trim()) i++;
      for (; i < lines.length; i++) {
        const m = lines[i].match(/^\s*(nama|name|tanggal|date|gambar|img)\s*:\s*(.*)$/i);
        if (!m) break;
        const k = m[1].toLowerCase();
        if (k === 'nama' || k === 'name') o.name = m[2].trim();
        else if (k === 'tanggal' || k === 'date') o.date = m[2].trim();
        else o.img = m[2].trim();
      }
      o.text = lines.slice(i).join('\n').trim();
      return o;
    }).filter((t) => t.name && (t.text || t.img));
  }
  function loadTesti(txt) {
    const list = parseTesti(txt);
    if (list.length) { S.testimonials = S.testimonials.concat(list); if (PAGES[cur].id === 'testimoni') render(); }
  }
  if (typeof window.TESTI_TXT === 'string') loadTesti(window.TESTI_TXT);
  else fetch('testimoni.txt', { cache: 'no-cache' }).then((r) => (r.ok ? r.text() : '')).then(loadTesti).catch(() => {});

  fromHash();
})();
