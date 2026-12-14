(function () {
  const root = document.documentElement;
  if (!root.classList.contains('intro-on')) { root.classList.add('ready'); return; }
  const intro = document.getElementById('intro'), scene = document.getElementById('scene'), screen = document.getElementById('screen');
  const code = document.getElementById('code'), cap = document.getElementById('cap'), wel = document.getElementById('welcome');
  const T = []; let done = false;
  const at = (ms, fn) => T.push(setTimeout(fn, ms));
  function geo(){
    screen.style.fontSize = Math.max(6.5, scene.offsetWidth * 0.0135).toFixed(2) + 'px';
    scene.style.transformOrigin = (screen.offsetLeft + screen.offsetWidth / 2) + 'px ' + (screen.offsetTop + screen.offsetHeight / 2) + 'px';
  }
  geo(); addEventListener('resize', geo);

  const TT = NOXI18N.T;
  const full = 'const nox = new NOX();\nnox.say("' + TT('Hoş geldiniz!') + '");';
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const hl = s => esc(s).replace(/"[^"]*"/g, m => '<i class="s">' + m + '</i>').replace(/\b(const|new)\b/g, '<i class="k">$1</i>').replace(/\.(\w+)\(/g, '.<i class="f">$1</i>(');
  let n = 0;
  function type(){
    if (done) return;
    n++; code.innerHTML = hl(full.slice(0, n)) + '<b class="caret"></b>';
    if (n < full.length) T.push(setTimeout(type, full[n - 1] === '\n' ? 240 : 34));
  }
  at(500, () => cap.classList.add('on'));
  at(1000, () => { scene.style.transition = 'transform 3.6s cubic-bezier(.2,.6,.3,1)'; scene.style.transform = 'scale(1.06)'; });
  at(1000, type);
  const typed = 1000 + full.length * 34 + 240;
  at(typed + 250, () => { code.innerHTML = hl(full) + '\n<i class="o">' + TT('✓ NOX hazır.') + '</i><b class="caret"></b>'; });

  function zoom(){
    cap.dataset.k = 'Şimdi içeri giriyoruz…'; cap.textContent = TT('Şimdi içeri giriyoruz…');
    const vw = innerWidth, vh = innerHeight;
    const cx = vw / 2 - scene.offsetWidth / 2 + screen.offsetLeft + screen.offsetWidth / 2;
    const cy = vh / 2 - scene.offsetHeight / 2 + screen.offsetTop + screen.offsetHeight / 2;
    const k = Math.max(vw / screen.offsetWidth, vh / screen.offsetHeight) * 1.02;
    scene.style.transition = 'transform 1.9s cubic-bezier(.65,0,.2,1)';
    scene.style.transform = 'translate(' + (vw / 2 - cx) + 'px,' + (vh / 2 - cy) + 'px) scale(' + k + ')';
    at(1300, () => wel.classList.add('on'));
    at(2600, finish);
  }
  at(typed + 1000, zoom);

  function finish(){
    if (done) return; done = true; T.forEach(clearTimeout);
    intro.classList.add('out'); root.classList.add('ready'); root.dispatchEvent(new Event('introdone'));
    setTimeout(() => { root.classList.remove('intro-on'); intro.remove(); }, 1000);
  }
  document.getElementById('skipIntro').addEventListener('click', finish);
  addEventListener('keydown', e => { if (e.key === 'Escape') finish(); });
})();
