(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = NOXI18N.T;

  /* bildirim */
  const tt = document.getElementById('toast'); let tm;
  window.NOXToast = m => { tt.textContent = m; tt.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => tt.classList.remove('on'), 2200); };

  /* bulut / yerel anahtari */
  const seg = document.querySelector('.seg');
  if (seg) {
    const pill = seg.querySelector('.pill'), bs = [...seg.querySelectorAll('button')], ps = [...document.querySelectorAll('.sw')];
    const place = () => { const b = bs.find(x => x.getAttribute('aria-selected') === 'true'); pill.style.width = b.offsetWidth + 'px'; pill.style.transform = 'translateX(' + (b.offsetLeft - 4) + 'px)'; };
    bs.forEach(b => b.addEventListener('click', () => {
      bs.forEach(x => x.setAttribute('aria-selected', String(x === b)));
      ps.forEach(p => p.classList.toggle('on', p.dataset.p === b.dataset.t)); place();
    }));
    place(); addEventListener('resize', place); addEventListener('noxlang', () => setTimeout(place, 30));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  }

  /* SSS: arama + tek acik */
  const fq = document.querySelector('.faqs'), fn = document.querySelector('.faqn'), dets = [...document.querySelectorAll('#sss details')];
  dets.forEach(d => d.addEventListener('toggle', () => { if (d.open) dets.forEach(o => { if (o !== d) o.open = false; }); }));
  if (fq) fq.addEventListener('input', () => {
    const L = NOXI18N.lang(), v = fq.value.trim().toLocaleLowerCase(L); let n = 0;
    dets.forEach(d => { const m = !v || d.textContent.toLocaleLowerCase(L).includes(v); d.style.display = m ? '' : 'none'; if (m) n++; });
    fn.hidden = n > 0;
  });

  /* Windows disi ziyaretciler icin not */
  const os = document.querySelector('.osn');
  if (os && !/Windows/i.test(navigator.userAgent)) os.hidden = false;

  /* paylas */
  const sh = document.getElementById('shareLink');
  if (sh) sh.addEventListener('click', async e => {
    e.preventDefault(); const u = location.href.split('#')[0];
    try { if (navigator.share) { await navigator.share({ title: document.title, url: u }); return; } } catch (_) { return; }
    let ok = false; try { await navigator.clipboard.writeText(u); ok = true; } catch (_) {}
    window.NOXToast(T(ok ? 'Bağlantı kopyalandı' : 'Kopyalanamadı, elle seç'));
  });

  /* dil degisince orb tepki verir */
  addEventListener('noxlang', () => { try { NoxOrb.burst(.5); } catch (_) {} });

  /* logo uzerine gelince harf karisimi */
  const lg = document.querySelector('nav .logo');
  if (lg && !reduce) {
    const node = [...lg.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim()), CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/', fin = node ? node.nodeValue : ''; let busy = false;
    lg.addEventListener('mouseenter', () => {
      if (!node || busy) return; busy = true; let f = 0;
      const iv = setInterval(() => { f++; node.nodeValue = fin.split('').map((c, i) => i < f / 3 ? c : CH[Math.random() * CH.length | 0]).join(''); if (f >= fin.length * 3) { clearInterval(iv); node.nodeValue = fin; busy = false; } }, 40);
    });
  }

  /* kaydirma hizina bagli hafif egim */
  if (!reduce) {
    let sk = 0, skT = 0, lY = scrollY, shown = false;
    addEventListener('scroll', () => { const dv = scrollY - lY; lY = scrollY; skT = Math.max(-2.2, Math.min(2.2, dv * .04)); }, { passive: true });
    (function loop(){
      skT *= .9; sk += (skT - sk) * .15;
      if (Math.abs(sk) > .004) { document.documentElement.style.setProperty('--sk', sk.toFixed(3)); shown = true; }
      else if (shown) { document.documentElement.style.setProperty('--sk', 0); shown = false; }
      requestAnimationFrame(loop);
    })();
  }
})();
