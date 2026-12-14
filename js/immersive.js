(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tl = document.querySelector('.tl');
  if (tl) {
    const rows = [...tl.children]; let tk = false;
    function up(){
      tk = false; const r = tl.getBoundingClientRect(), vh = innerHeight;
      tl.style.setProperty('--tp', Math.max(0, Math.min(1, (vh * .65 - r.top) / r.height)).toFixed(3));
      rows.forEach(x => x.classList.toggle('lit', x.getBoundingClientRect().top + 20 < vh * .65));
    }
    addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(up); } }, { passive: true });
    addEventListener('resize', up); up();
  }
  const dash = document.querySelector('.dash');
  if (dash) {
    const $ = id => document.getElementById(id), cpu = $('bCpu'), ram = $('bRam'), vc = $('vCpu'), vr = $('vRam'), sp = $('spark');
    const tg = [...dash.querySelectorAll('.tgl')];
    let c = 28, r = 44, hist = Array.from({ length: 32 }, () => 28), iv = null, n = 0;
    function step(){
      c = Math.max(8, Math.min(86, c + (Math.random() - .48) * 16)); r = Math.max(30, Math.min(70, r + (Math.random() - .5) * 4));
      hist.push(c); hist.shift();
      cpu.style.width = c.toFixed(0) + '%'; ram.style.width = r.toFixed(0) + '%'; vc.textContent = c.toFixed(0) + '%'; vr.textContent = r.toFixed(0) + '%';
      sp.setAttribute('d', hist.map((v, i) => (i ? 'L' : 'M') + (i * 200 / 31).toFixed(1) + ',' + (38 - v * .4).toFixed(1)).join(''));
      if (++n % 4 === 0) tg.forEach(t => t.classList.toggle('on'));
    }
    step();
    if (!reduce) {
      const dio = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { if (!iv) iv = setInterval(step, 900); } else { clearInterval(iv); iv = null; }
      }), { threshold: .2 });
      dio.observe(dash);
    }
  }
})();
