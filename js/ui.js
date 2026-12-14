(function () {
  const root = document.documentElement;
  const fine = matchMedia('(pointer: fine)').matches, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tt = document.querySelector('.totop'), pr = tt.querySelector('.prg'), L = 2 * Math.PI * 19;
  pr.style.strokeDasharray = L;
  function sc(){
    const p = scrollY / Math.max(1, root.scrollHeight - innerHeight);
    pr.style.strokeDashoffset = L * (1 - p);
    tt.classList.toggle('show', scrollY > 700);
    root.classList.toggle('moved', scrollY > 80);
    root.style.setProperty('--sy', scrollY);
  }
  addEventListener('scroll', sc, { passive:true }); sc();
  tt.addEventListener('click', () => scrollTo({ top:0, behavior: reduce ? 'auto' : 'smooth' }));
  if (!fine || reduce) return;


  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18) + 'px,' + ((e.clientY - r.top - r.height / 2) * .28) + 'px)'; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  document.querySelectorAll('.chip,.dl').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      c.style.transform = 'perspective(800px) rotateX(' + (-py * 7) + 'deg) rotateY(' + (px * 9) + 'deg)';
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
})();
