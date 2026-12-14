(function () {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer: fine)').matches;
  const T = NOXI18N.T;
  const secs = [...document.querySelectorAll('main section')];

  /* --- yildiz alani --- */
  (function () {
    const cv = document.getElementById('stars'), c = cv.getContext('2d');
    let W, H, DPR, st = [], mx = 0, sy = scrollY, shoot = null, nextShoot = performance.now() + 4000;
    function size(){
      DPR = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR;
      st = Array.from({ length: Math.round(innerWidth / 9) }, () => ({ x: Math.random(), y: Math.random(), z: .2 + Math.random() * .8, t: Math.random() * 6.28 }));
    }
    size(); addEventListener('resize', size);
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; }, { passive: true });
    function draw(now){
      sy += (scrollY - sy) * .1; c.clearRect(0, 0, W, H);
      for (const s of st) {
        const y = (((s.y * H - sy * s.z * .35 * DPR) % H) + H) % H, x = s.x * W + mx * s.z * 40 * DPR;
        const a = .25 + .55 * s.z * (.6 + .4 * Math.sin(now / 700 + s.t)), r = s.z * 1.7 * DPR;
        c.fillStyle = 'rgba(170,200,255,' + a.toFixed(2) + ')'; c.fillRect(x, y, r, r);
      }
      if (!reduce && now > nextShoot && !shoot) { shoot = { x: Math.random() * W * .8, y: Math.random() * H * .4, l: 0 }; nextShoot = now + 6000 + Math.random() * 6000; }
      if (shoot) {
        shoot.l += 14 * DPR; shoot.x += 14 * DPR; shoot.y += 7 * DPR;
        const g = c.createLinearGradient(shoot.x - 120 * DPR, shoot.y - 60 * DPR, shoot.x, shoot.y);
        if (g && g.addColorStop) { g.addColorStop(0, 'rgba(91,140,255,0)'); g.addColorStop(1, 'rgba(200,220,255,.9)'); c.strokeStyle = g; }
        c.lineWidth = 1.5 * DPR; c.beginPath(); c.moveTo(shoot.x - 120 * DPR, shoot.y - 60 * DPR); c.lineTo(shoot.x, shoot.y); c.stroke();
        if (shoot.l > 260 * DPR) shoot = null;
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  /* --- tarama cizgisi --- */
  const sw = document.getElementById('sweep'); let lastId = null, lastY = scrollY;
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.id, down = scrollY >= lastY; lastY = scrollY;
    if (lastId !== null && lastId !== id && !reduce) {
      sw.className = 'sweep'; void sw.offsetWidth; sw.className = 'sweep go' + (down ? '' : ' up');
    }
    lastId = id;
  }), { rootMargin: '-45% 0px -45% 0px' });
  secs.forEach(x => so.observe(x));

  /* --- kaydirmaya bagli derinlik + orb donusu --- */
  let tick = false, prevY = scrollY;
  function par(){
    tick = false; const vh = innerHeight;
    secs.forEach(sec => {
      const r = sec.getBoundingClientRect(); if (r.bottom < -vh || r.top > 2 * vh) return;
      const cc = (r.top + r.height / 2 - vh / 2) / vh, col = sec.querySelector('.col');
      col.style.setProperty('--dy', (cc * -30).toFixed(1) + 'px');
      col.style.setProperty('--op', (1 - Math.min(1, Math.max(0, (Math.abs(cc) - .6) / .4)) * .55).toFixed(2));
      sec.style.setProperty('--ny', (cc * 90).toFixed(1) + 'px');
    });
  }
  addEventListener('scroll', () => {
    const dv = scrollY - prevY; prevY = scrollY;
    try { NoxOrb.spinBy(dv * .00009); } catch (_) {}
    if (!reduce && !tick) { tick = true; requestAnimationFrame(par); }
  }, { passive: true });
  if (!reduce) par();

  /* --- hero fare paralaksi --- */
  const topSec = document.getElementById('top');
  addEventListener('pointermove', e => {
    topSec.style.setProperty('--hx', (e.clientX / innerWidth - .5).toFixed(3));
    topSec.style.setProperty('--hy', (e.clientY / innerHeight - .5).toFixed(3));
  }, { passive: true });

  /* --- ozel imlec + tiklama dalgasi --- */
  if (fine && !reduce) {
    addEventListener('pointerdown', e => {
      if (e.target.closest && e.target.closest('a,button,input,.chip,summary,.pal')) return;
      const r = document.createElement('div'); r.className = 'rip'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
      document.body.appendChild(r); setTimeout(() => r.remove(), 950);
    });
  }

  /* --- baslik harf karistirma --- */
  if (!reduce) {
    const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}', done = new WeakSet(); let gen = 0;
    window.addEventListener('noxlang', () => { gen++; });
    function scramble(dt){
      const node = [...dt.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim()); if (!node) return;
      const fin = node.nodeValue, g = gen; let f = 0; const N = 14;
      const iv = setInterval(() => {
        if (g !== gen) { clearInterval(iv); return; }
        f++; node.nodeValue = fin.split('').map((ch, i) => ch === ' ' || i < fin.length * f / N ? ch : CH[Math.random() * CH.length | 0]).join('');
        if (f >= N) { clearInterval(iv); node.nodeValue = fin; }
      }, 38);
    }
    const sio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !done.has(e.target)) { done.add(e.target); setTimeout(() => scramble(e.target), 250); }
    }), { threshold: .8 });
    document.querySelectorAll('.feat dt').forEach(dt => sio.observe(dt));
  }

  /* --- bosta kalinca orb nefes alir --- */
  let last = Date.now();
  ['pointermove', 'keydown', 'scroll', 'pointerdown'].forEach(ev => addEventListener(ev, () => { last = Date.now(); }, { passive: true }));
  setInterval(() => { if (Date.now() - last > 14000) { try { NoxOrb.burst(.5); } catch (_) {} last = Date.now() - 7000; } }, 9000);
})();
