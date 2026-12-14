(function () {
  const root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ready = fn => root.classList.contains('intro-on') && !root.classList.contains('ready') ? root.addEventListener('introdone', fn, { once:true }) : fn();
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const orb = s => { try { NoxOrb.setState(s); } catch (_) {} };
  const T = NOXI18N.T;

  const rw = document.getElementById('rotw');
  const W = ['takvimini yönetir', 'müziği açar', 'belgeni okur', 'kod yazar ve çalıştırır', 'el hareketini anlar', 'telefonundan komut alır'];
  if (rw) {
    if (reduce) rw.textContent = W[0];
    else ready(async () => { let i = 0; for (;;) {
      const w = T(W[i++ % W.length]);
      for (let k = 1; k <= w.length; k++) { rw.textContent = w.slice(0, k); await sleep(55); }
      await sleep(1500);
      for (let k = w.length; k >= 0; k--) { rw.textContent = w.slice(0, k); await sleep(28); }
      await sleep(250);
    } });
  }

  const IC = [
    '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',
    '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
    '<path d="M8 13V5a2 2 0 0 1 4 0v6M12 11V3.5a2 2 0 0 1 4 0V11M16 11V6a2 2 0 0 1 4 0v8a8 8 0 0 1-8 8h-1a7 7 0 0 1-6-3.5L3 14a2 2 0 0 1 3-2.5l2 1.5"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
    '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    '<path d="M4 17l6-6-6-6M12 19h8"/>',
    '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'
  ];
  document.querySelectorAll('#ozellikler .feat dt').forEach((dt, i) => {
    if (!IC[i]) return;
    dt.insertAdjacentHTML('afterbegin', '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + IC[i] + '</svg>');
    dt.querySelectorAll('.ic *').forEach(p => p.setAttribute('pathLength', '60'));
  });

  const R = { NOX:'Toplantın 15 dakika sonra. İstersen toplantı modunu açayım.', JARVIS:'Efendim, toplantınız 15 dakika sonra başlayacak.', FRIDAY:'Hazırız! Toplantı 15 dakika sonra, hemen başlıyoruz.', ULTRON:'15 dakika. Hazırlıksız girme.' };
  const cr = document.getElementById('cr'); let ct = 0;
  async function say(name){
    const id = ++ct, t = T(R[name]); cr.textContent = '';
    for (let k = 1; k <= t.length; k++) { if (id !== ct) return; cr.textContent = t.slice(0, k); await sleep(18); }
  }
  const chips = [...document.querySelectorAll('.chips .chip')];
  chips.forEach(c => {
    c.setAttribute('role', 'button'); c.setAttribute('tabindex', '0');
    const pick = () => { chips.forEach(x => x.classList.toggle('sel', x === c)); say(c.querySelector('b').textContent); };
    c.addEventListener('click', pick);
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });
  if (chips[0] && cr) { chips[0].classList.add('sel'); cr.textContent = T(R.NOX); }

  const chat = document.getElementById('chat'), pills = [...document.querySelectorAll('#pills button')];
  const CMD = [
    ['Odak modunu aç.', 'Odak modu açıldı. Bildirimleri sessize aldım.'],
    ['Spotify’ı aç, sıradakine geç.', 'Spotify açıldı, sıradaki şarkıya geçtim.'],
    ['Bu belgeyi tara ve oku.', 'Belgeyi taradım. Okumaya başlıyorum.'],
    ['Bir Python betiği yaz ve çalıştır.', 'Betiği yazdım ve çalıştırdım. Çıktı hazır.'],
    ['Toplantı modunu başlat.', 'Toplantı modu hazır. Bildirimler kapalı.']
  ];
  let busy = false, played = false;
  function bubble(cls, html){
    const p = document.createElement('p'); p.className = cls + ' pop'; p.innerHTML = html; chat.appendChild(p);
    while (chat.children.length > 6) chat.firstChild.remove();
    return p;
  }
  async function run(i){
    if (busy) return; busy = true; played = true; pills.forEach(b => b.disabled = true);
    const base = document.getElementById('komutlar').dataset.state;
    bubble('u', T(CMD[i][0])); orb('listening'); await sleep(700);
    const n = bubble('n', '<span class="dots"><i></i><i></i><i></i></span>'); orb('thinking'); await sleep(1000);
    orb('speaking'); n.textContent = '';
    const t = T(CMD[i][1]);
    for (let k = 1; k <= t.length; k++) { n.textContent = t.slice(0, k); await sleep(22); }
    try { NoxOrb.burst(.6); } catch (_) {}
    await sleep(500); orb(base); busy = false; pills.forEach(b => b.disabled = false);
  }
  pills.forEach((b, i) => b.addEventListener('click', () => run(i)));
  if (chat) { const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !played) { cio.disconnect(); run(0); } }), { threshold: .5 }); cio.observe(chat); }

  const S = [['Özellikler','ozellikler'],['El kontrolü','elkontrol'],['Yapay zekâlar','yapayzeka'],['Bulut mu, yerel mi?','bulutyerel'],['Nasıl çalışır','akis'],['Komut merkezi','komutmerkezi'],['Günün her anında','senaryolar'],['Komutlar','komutlar'],['Kurulum','kurulum'],['Güvenlik','guvenlik'],['Sık sorulanlar','sss'],['Destek','destek'],['İndir','indir']];
  const pal = document.getElementById('pal'), q = document.getElementById('palq'), ul = document.getElementById('pall');
  let sel = 0, shown = S;
  function draw(){ ul.innerHTML = shown.map((s, i) => '<li data-id="' + s[1] + '" class="' + (i === sel ? 'on' : '') + '">' + T(s[0]) + '</li>').join(''); }
  function open(){ pal.hidden = false; q.value = ''; shown = S; sel = 0; draw(); q.focus(); }
  function close(){ pal.hidden = true; }
  function go(id){ close(); const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  q.addEventListener('input', () => { const v = q.value.trim().toLocaleLowerCase(NOXI18N.lang()); shown = S.filter(s => T(s[0]).toLocaleLowerCase(NOXI18N.lang()).includes(v)); sel = 0; draw(); });
  ul.addEventListener('click', e => { const li = e.target.closest('li'); if (li) go(li.dataset.id); });
  pal.addEventListener('click', e => { if (e.target === pal) close(); });
  addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '');
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? open() : close(); return; }
    if (e.key === '/' && !typing && pal.hidden) { e.preventDefault(); open(); return; }
    if (pal.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); draw(); }
    else if (e.key === 'Enter' && shown[sel]) go(shown[sel][1]);
  });
  document.getElementById('palBtn').addEventListener('click', open);
  window.addEventListener('noxlang', () => {
    const c = chips.find(x => x.classList.contains('sel'));
    if (c && cr) { ct++; cr.textContent = T(R[c.querySelector('b').textContent]); }
    if (chat) { chat.innerHTML = ''; bubble('u', T(CMD[0][0])); bubble('n', T(CMD[0][1])); }
    if (!pal.hidden) { shown = S; draw(); }
  });
  if (/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelector('#palBtn kbd').textContent = '⌘K';
})();
