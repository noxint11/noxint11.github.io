(function () {
  const root = document.documentElement;
  root.classList.add('js');
  const whenReady = fn => root.classList.contains('intro-on') && !root.classList.contains('ready') ? root.addEventListener('introdone', fn, { once:true }) : fn();
  const mobile = () => innerWidth <= 820;
  let current = document.getElementById('top');
  function place(sec){
    if (!sec) return;
    NoxOrb.setState(sec.dataset.state);
    if (mobile()) NoxOrb.moveTo(.5, .2, .16);
    else NoxOrb.moveTo(+sec.dataset.x, +sec.dataset.y, +sec.dataset.s);
  }
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting){ current = e.target; place(current); try { NoxOrb.burst(.3); } catch (_) {} document.querySelectorAll('nav ul a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id)); } });
  }, { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('main section').forEach(x => io.observe(x));
  addEventListener('resize', () => place(current));
  place(current);

  /* ilerleme çubuğu + nav */
  const nav = document.querySelector('nav'), bar = document.querySelector('.progress');
  function onScroll(){
    nav.classList.toggle('scrolled', scrollY > 30);
    bar.style.transform = 'scaleX(' + (scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4) + ')';
  }
  addEventListener('scroll', onScroll, { passive:true }); onScroll();

  /* sırayla beliren öğeler */
  document.querySelectorAll('main h2').forEach(h => {
    const txt = h.textContent.trim(); h.setAttribute('aria-label', txt);
    h.innerHTML = txt.split(/\s+/).map((w, i) => '<span class="hw" aria-hidden="true"><span style="--w:' + i + '">' + w + '</span></span>').join(' ');
  });
  const sel = '.col > h2, .col > h3, .col > p, .col > .btns, .col > .stats > div, .col > .dl, .feat > div, .chip, .tags span, .steps li, details, .chat > p, .chat > small, .stats > div';
  document.querySelectorAll('main section').forEach(sec => {
    let i = 0;
    sec.querySelectorAll(sel).forEach(el => {
      el.setAttribute('data-r','');
      el.style.setProperty('--i', el.closest('.chat') ? (i++ * 4) : Math.min(i++, 9));
    });
  });
  function countUp(b){
    const n = +b.dataset.count, t0 = performance.now(), d = 1300;
    (function step(t){ const k = Math.min(1,(t - t0)/d), v = 1 - Math.pow(1 - k, 3); b.textContent = Math.round(n * v); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add('in'); rio.unobserve(el);
    setTimeout(() => el.classList.add('done'), 1400 + (parseFloat(el.style.getPropertyValue('--i')) || 0) * 85);
    const b = el.querySelector && el.querySelector('b[data-count]');
    if (b) countUp(b);
  }), { threshold: .15 });
  whenReady(() => document.querySelectorAll('[data-r]').forEach(el => rio.observe(el)));

  const cp = document.getElementById('copyMail');
  if (cp) cp.addEventListener('click', async () => {
    const m = 'huseyinmilazim49@gmail.com'; let ok = false;
    try { await navigator.clipboard.writeText(m); ok = true; }
    catch (e) { const t = document.createElement('textarea'); t.value = m; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (_) {} t.remove(); }
    window.NOXToast(NOXI18N.T(ok ? 'Kopyalandı' : 'Kopyalanamadı, elle seç'));
  });

  /* kartlarda imleci izleyen ışık */
  addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.chip');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
})();
