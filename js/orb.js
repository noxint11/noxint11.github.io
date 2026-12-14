(function () {
  const BLU=[70,140,255], WHT=[255,255,255];
  const COLORS = { idle:BLU, listening:BLU, thinking:BLU, speaking:BLU, alert:BLU };
  const RING = { idle:[BLU,BLU,BLU,BLU], listening:[BLU,BLU,BLU,BLU], thinking:[BLU,BLU,BLU,BLU], speaking:[BLU,BLU,BLU,BLU], alert:[BLU,BLU,BLU,BLU] };
  const ACC = { idle:BLU, listening:BLU, thinking:BLU, speaking:BLU, alert:BLU };
  const HB = { idle:215, listening:205, thinking:230, speaking:220, alert:195 }, RO = [0,10,-10,18];
  let hb = 215;
  const SPIN = { idle:1, listening:1.4, thinking:3.2, speaking:1.8, alert:2.4 };
  const rs = document.documentElement.style;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tgt = { x:.74, y:.5, size:.34 }, cur = { x:.74, y:.5, size:.34 };
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden','true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1';
  const ctx = cv.getContext('2d');
  let W, H, DPR;

  function resize(){ DPR = Math.min(devicePixelRatio||1, 2); W = cv.width = innerWidth*DPR; H = cv.height = innerHeight*DPR; }
  const rnd = (a,b) => a + Math.random()*(b-a);
  const P = [];
  const rings = [{tx:.35,tz:0,sp:.5,r:1.12},{tx:1.2,tz:.6,sp:-.35,r:1.06},{tx:-.5,tz:1.1,sp:.28,r:1.18},{tx:1.5,tz:-.4,sp:.6,r:.98}];
  function build(){
    P.length = 0;
    const k = innerWidth < 700 ? .5 : 1;
    const add = o => { o.dx=o.dy=o.dz=o.vx=o.vy=o.vz=0; P.push(o); };
    for (let i=0;i<2600*k;i++){ const u=Math.random()*2-1,t=Math.random()*6.2832,r=Math.sqrt(1-u*u),q=rnd(.97,1.03); add({g:0,x:r*Math.cos(t)*q,y:u*q,z:r*Math.sin(t)*q,s:rnd(.6,1.3)}); }
    for (let i=0;i<1800*k;i++){ const u=Math.random()*2-1,t=Math.random()*6.2832,r=Math.sqrt(1-u*u),q=Math.pow(Math.random(),.7)*.5; add({g:0,x:r*Math.cos(t)*q,y:u*q,z:r*Math.sin(t)*q,s:rnd(.5,1.1)}); }
    rings.forEach((rg,gi)=>{ for (let i=0;i<650*k;i++) add({g:gi+1,th:Math.random()*6.2832,w:rnd(-.025,.025),s:rnd(.7,1.5)}); });
  }

  let state='idle', level=0, levelT=0, burstP=0, spin=1;
  const col = COLORS.idle.slice(), rc = RING.idle.map(a=>a.slice()), ac = ACC.idle.slice();
  let rx=.4, ry=0, vrx=0, vry=.004, drag=false, lx=0, ly=0;
  const ptr = { x:-9999, y:-9999, vx:0, vy:0 };
  const interactive = el => el && el.closest && el.closest('button,input,a,summary,details,.dl,[data-no-orb]');

  addEventListener('pointermove', e => {
    const x=e.clientX*DPR, y=e.clientY*DPR;
    ptr.vx=x-ptr.x; ptr.vy=y-ptr.y; ptr.x=x; ptr.y=y;
    if (drag){ vry=(x-lx)*.0009; vrx=(y-ly)*.0009; ry+=vry*8; rx+=vrx*8; lx=x; ly=y; }
  });
  addEventListener('pointerdown', e => { if (interactive(e.target)) return; drag=true; lx=e.clientX*DPR; ly=e.clientY*DPR; });
  addEventListener('pointerup', () => drag=false);
  addEventListener('pointercancel', () => drag=false);
  document.addEventListener('pointerleave', () => { ptr.x=ptr.y=-9999; });
  addEventListener('dblclick', e => { if (!interactive(e.target)) api.burst(1.2); });

  let an=null, anBuf=null, actx=null;
  function pollAudio(){
    if (!an) return;
    an.getByteTimeDomainData(anBuf);
    let s=0; for (let i=0;i<anBuf.length;i++){ const v=(anBuf[i]-128)/128; s+=v*v; }
    levelT = Math.min(1, Math.sqrt(s/anBuf.length)*4);
  }

  function frame(now){
    pollAudio();
    level += (levelT-level)*.2; levelT *= .92;
    const tc = COLORS[state];
    for (let i=0;i<3;i++){ col[i] += (tc[i]-col[i])*.06; ac[i] += (ACC[state][i]-ac[i])*.06; for (let r=0;r<4;r++) rc[r][i] += (RING[state][r][i]-rc[r][i])*.06; }
    spin += (SPIN[state]-spin)*.05;
    hb += (HB[state]-hb)*.04; document.documentElement.style.setProperty('--hue', hb.toFixed(1));
    for (const k in cur) cur[k] += (tgt[k]-cur[k])*.06;
    rs.setProperty('--ox',(cur.x*100).toFixed(1)+'%'); rs.setProperty('--oy',(cur.y*100).toFixed(1)+'%'); rs.setProperty('--lv',level.toFixed(2));

    const t = now/1000;
    ctx.globalCompositeOperation='source-over'; ctx.clearRect(0,0,W,H); ctx.globalCompositeOperation='lighter';
    if (!drag){ ry += vry*spin*(reduce?.3:1); rx += vrx; vrx*=.96; vry += (.004-vry)*.02; }
    const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
    const S = Math.min(W,H)*cur.size;
    const SS = S*(1+level*.12+burstP*.1);
    const reach = Math.max(90*DPR, SS*.28);
    const ox=W*cur.x, oy=H*cur.y, tt=t*spin;

    for (const p of P){
      let x,y,z;
      if (p.g===0){ x=p.x; y=p.y; z=p.z; }
      else {
        const rg=rings[p.g-1], a=p.th+tt*rg.sp+p.w;
        const X=Math.cos(a)*rg.r, Y=p.w*3, Z=Math.sin(a)*rg.r;
        const y1=Y*Math.cos(rg.tx)-Z*Math.sin(rg.tx), z1=Y*Math.sin(rg.tx)+Z*Math.cos(rg.tx);
        x=X*Math.cos(rg.tz)-y1*Math.sin(rg.tz); y=X*Math.sin(rg.tz)+y1*Math.cos(rg.tz); z=z1;
      }
      const x1=x*cy+z*sy, z1=-x*sy+z*cy;
      const y1=y*cx-z1*sx, z2=y*sx+z1*cx;
      const vx=x1*SS+p.dx, vy=y1*SS+p.dy, vz=z2*SS+p.dz;
      const persp=1/(1-vz/(SS*4));
      const sxp=ox+vx*persp, syp=oy+vy*persp;

      const ddx=sxp-ptr.x, ddy=syp-ptr.y, d2=ddx*ddx+ddy*ddy;
      if (d2<reach*reach){
        const d=Math.sqrt(d2)+.001, f=1-d/reach, push=f*f*7*DPR;
        p.vx += ddx/d*push+ptr.vx*.03*f+rnd(-.6,.6);
        p.vy += ddy/d*push+ptr.vy*.03*f+rnd(-.6,.6);
        p.vz += rnd(-1.5,1.5)*f*DPR;
      }
      if (burstP>.02){
        const m=Math.hypot(vx,vy,vz)+1, b=burstP*2.2*DPR;
        p.vx+=vx/m*b; p.vy+=vy/m*b; p.vz+=vz/m*b;
      }
      p.vx-=p.dx*.012; p.vy-=p.dy*.012; p.vz-=p.dz*.012;
      p.vx*=.93; p.vy*=.93; p.vz*=.93;
      p.dx+=p.vx; p.dy+=p.vy; p.dz+=p.vz;

      const depth=(vz/SS+1.4)/2.8;
      const disp=Math.min(1,(Math.abs(p.dx)+Math.abs(p.dy))/(60*DPR));
      const al=.22+depth*.6+disp*.2+level*.15;
      const w=depth*.35+disp*.25+level*.2;
      const hh = hb + (p.g===0 ? p.y*16 : RO[p.g-1]) + Math.sin(t*.6)*7;
      ctx.fillStyle='hsla('+hh.toFixed(0)+',92%,'+Math.min(92,54+w*42).toFixed(0)+'%,'+al+')';
      const sz=p.s*DPR*(.7+depth*.9)*persp;
      ctx.fillRect(sxp-sz/2, syp-sz/2, sz, sz);
    }
    burstP *= .9;
    requestAnimationFrame(frame);
  }

  const api = window.NoxOrb = {
    setState(s){ if (COLORS[s]) state=s; },
    getState(){ return state; },
    setLevel(v){ levelT=Math.max(0,Math.min(1,v)); },
    burst(p){ burstP=Math.min(3, p==null?1:p); },
    spinBy(v){ vry = Math.max(-.09, Math.min(.09, vry + v)); },
    moveTo(x,y,size){ tgt.x=x; tgt.y=y; tgt.size=size; },
    attachStream(stream){
      actx = actx || new (window.AudioContext||window.webkitAudioContext)();
      an = actx.createAnalyser(); an.fftSize=512; anBuf=new Uint8Array(an.fftSize);
      actx.createMediaStreamSource(stream).connect(an);
    },
    detach(){ an=null; }
  };

  document.body.appendChild(cv); resize(); build();
  addEventListener('resize', resize);
  requestAnimationFrame(frame);
})();