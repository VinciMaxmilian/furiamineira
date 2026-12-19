/* Abertura animada da logo Fúria Mineira (só ao abrir o site, não ao recarregar) */
function fmIntroRun() {
  var root = document.documentElement;
  if (!root.classList.contains('fm-intro') || !window.gsap) { root.classList.remove('fm-intro'); return; }

  var NS = 'http://www.w3.org/2000/svg';
  var SPEED = 1.35;
  var G = {
    F: 'M0,0 L56,0 L48,14 L14,14 L14,28 L40,28 L34,42 L14,42 L14,70 L0,70Z',
    U: 'M0,0 L14,0 L14,54 L18,56 L38,56 L42,54 L42,0 L56,0 L56,62 L48,70 L8,70 L0,62Z',
    R: 'M0,0 L46,0 L56,10 L56,34 L46,44 L56,70 L40,70 L32,46 L14,46 L14,70 L0,70Z M14,14 L40,14 L42,18 L42,28 L40,32 L14,32Z',
    I: 'M0,8 L14,0 L14,70 L0,70Z',
    A: 'M0,70 L20,0 L36,0 L56,70 L42,70 L39,54 L17,54 L14,70Z M21,42 L35,42 L28,22Z',
    M: 'M0,70 L0,0 L16,0 L28,30 L40,0 L56,0 L56,70 L42,70 L42,28 L31,52 L25,52 L14,28 L14,70Z',
    N: 'M0,0 L14,0 L42,44 L42,0 L56,0 L56,70 L42,70 L14,26 L14,70 L0,70Z',
    E: 'M0,0 L56,0 L50,14 L14,14 L14,28 L40,28 L40,42 L14,42 L14,56 L56,56 L50,70 L0,70Z'
  };
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function glyph(k, x, fill, parent) {
    var g = el('g', {}, parent); // o wrapper recebe as animações; o path guarda a posição
    el('path', { d: G[k], 'fill-rule': 'evenodd', fill: fill, transform: 'translate(' + x + ',0)' }, g);
    return g;
  }

  // ---------- overlay ----------
  var wrap = document.createElement('div');
  wrap.id = 'fm-intro';
  wrap.setAttribute('role', 'presentation');
  var skip = document.createElement('button');
  skip.type = 'button'; skip.className = 'fm-intro-skip'; skip.textContent = 'Pular';
  var svg = el('svg', { 'aria-hidden': 'true' });
  wrap.appendChild(svg); wrap.appendChild(skip);
  document.body.appendChild(wrap);

  var W = window.innerWidth, H = window.innerHeight;
  var unitsW = W >= H ? 680 : 500, unitsH = unitsW * H / W;
  if (unitsH < 300) { unitsH = 300; unitsW = unitsH * W / H; }
  var vx = 186 - unitsW / 2, vy = 106 - unitsH / 2;
  svg.setAttribute('viewBox', vx + ' ' + vy + ' ' + unitsW + ' ' + unitsH);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');

  var defs = el('defs', {}, svg);
  defs.innerHTML =
    '<radialGradient id="fmGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#A5321A" stop-opacity=".55"/><stop offset=".55" stop-color="#A5321A" stop-opacity=".12"/><stop offset="1" stop-color="#A5321A" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="fmVig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>' +
    '<clipPath id="fmBandClip"><rect id="fmBandClipRect" x="0" y="130" width="0" height="70"/></clipPath>';
  var full = { x: vx - 40, y: vy - 40, width: unitsW + 80, height: unitsH + 80 };
  function fullRect(fill, extra) { var a = { fill: fill }; for (var k in full) a[k] = full[k]; for (var j in extra || {}) a[j] = extra[j]; return el('rect', a, svg); }

  fullRect('#0f0e0b');
  var glowEl = el('ellipse', { cx: 186, cy: 110, rx: 260, ry: 200, fill: 'url(#fmGlow)', opacity: 0 }, svg);
  var streak = el('rect', { x: -400, y: 104, width: 300, height: 3, fill: '#C4411C', opacity: 0 }, svg);
  var streak2 = el('rect', { x: 700, y: 122, width: 220, height: 2, fill: '#EDE6D8', opacity: 0 }, svg);
  var ring = el('circle', { cx: 186, cy: 106, r: 10, fill: 'none', stroke: '#EDE6D8', 'stroke-width': 3, opacity: 0 }, svg);
  var ring2 = el('circle', { cx: 186, cy: 106, r: 10, fill: 'none', stroke: '#C4411C', 'stroke-width': 6, opacity: 0 }, svg);
  var cam = el('g', {}, svg);
  var logo = el('g', {}, cam);
  var glitchR = el('g', { opacity: 0, style: 'mix-blend-mode:screen' }, logo);
  var glitchB = el('g', { opacity: 0, style: 'mix-blend-mode:screen' }, logo);
  var word = el('g', { transform: 'translate(41.5,50) scale(1.1)' }, logo);
  var band = el('g', { 'clip-path': 'url(#fmBandClip)' }, logo);
  var bandPoly = el('polygon', { points: '30,140 350,140 342,184 22,184', fill: '#A5321A' }, band);
  var mineG = el('g', {}, band);
  var iconOuter = el('g', { transform: 'translate(41.5,50) scale(1.1)' }, logo);
  var iconG = el('g', {}, iconOuter);
  var iconSh = glyph('U', 64, '#A5321A', iconG);
  glyph('U', 64, '#EDE6D8', iconG);
  var accent = el('path', { d: 'M94,-24 L110,-24 L98,-8 L82,-8Z', fill: '#C4411C' }, iconG);
  var sparksG = el('g', { stroke: '#EDE6D8', 'stroke-linecap': 'round' }, logo);
  fullRect('url(#fmVig)');
  var flash = fullRect('#EDE6D8', { opacity: 0 });

  // letras F R I A (o Ú vem do ícone)
  var letterGroups = [], shadows = [];
  [['F', 0], ['R', 128], ['I', 192], ['A', 214]].forEach(function (p) {
    var g = el('g', {}, word);
    shadows.push(glyph(p[0], p[1], '#A5321A', g));
    glyph(p[0], p[1], '#EDE6D8', g);
    letterGroups.push(g);
  });
  // MINEIRA vazado
  var mineEls = [];
  [['M', 40], ['I', 92], ['N', 126.4], ['E', 178.4], ['I', 230.4], ['R', 264.8], ['A', 316.8]].forEach(function (p) {
    var g = el('g', {}, mineG);
    el('path', { d: G[p[0]], 'fill-rule': 'evenodd', fill: '#0f0e0b', transform: 'translate(' + p[1] + ',147.3) scale(0.42)' }, g);
    mineEls.push(g);
  });
  // cópias do glitch
  [[glitchR, '#ff2a1a'], [glitchB, '#21d4ff']].forEach(function (p) {
    var g = el('g', { transform: 'translate(41.5,50) scale(1.1)' }, p[0]);
    [['F', 0], ['U', 64], ['R', 128], ['I', 192], ['A', 214]].forEach(function (q) { glyph(q[0], q[1], p[1], g); });
    el('polygon', { points: '30,140 350,140 342,184 22,184', fill: p[1] }, p[0]);
  });
  // faíscas
  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  var ix = 41.5 + 96 * 1.1, iy = 50 - 16 * 1.1, sparks = [];
  for (var i = 0; i < 16; i++) {
    var a = (-Math.PI) * (0.05 + 0.9 * (i / 15)) + (rnd() - .5) * 0.25, len = 18 + rnd() * 34;
    var l = el('line', { x1: ix, y1: iy, x2: ix, y2: iy, 'stroke-width': (1 + rnd() * 1.6).toFixed(2), stroke: i % 3 === 0 ? '#C4411C' : '#EDE6D8', opacity: 0 }, sparksG);
    sparks.push({ l: l, a: a, len: len });
  }

  // ---------- timeline ----------
  var gsap = window.gsap;
  gsap.defaults({ immediateRender: false });
  var tl = gsap.timeline({ paused: true, onComplete: finish });
  function shake(t, amp, n, dur) {
    var kf = [], s = amp;
    for (var k = 0; k < n; k++) { kf.push({ x: (rnd() - .5) * 2 * s, y: (rnd() - .5) * 2 * s, rotation: (rnd() - .5) * s * 0.25, duration: dur / n }); s *= 0.72; }
    kf.push({ x: 0, y: 0, rotation: 0, duration: dur / n });
    tl.to(cam, { keyframes: kf, ease: 'none', svgOrigin: '186 106' }, t);
  }
  var ICX = 92, ICY = 22, ICS = 2.5, IDX = 131.4 - ICX, IDY = 50.9 - ICY;
  var ic = { s: 9, dx: IDX, dy: IDY, o: 0 };
  function applyIcon() { iconG.setAttribute('transform', 'translate(' + ic.dx + ',' + ic.dy + ') translate(' + ICX + ',' + ICY + ') scale(' + ic.s + ') translate(' + (-ICX) + ',' + (-ICY) + ')'); iconG.setAttribute('opacity', ic.o); }
  applyIcon();
  gsap.set(letterGroups, { opacity: 0, scale: 3.2, y: -30, transformOrigin: '50% 50%' });
  gsap.set(accent, { opacity: 0, x: 40, y: -70, rotation: -25, transformOrigin: '50% 50%' });
  gsap.set(mineEls, { scaleY: 0, transformOrigin: '50% 100%' });

  tl.to(streak, { opacity: 1, duration: .05 }, 0.05)
    .to(streak, { x: 1100, duration: .38, ease: 'power2.in' }, 0.05)
    .to(streak, { opacity: 0, duration: .05 }, 0.4)
    .to(streak2, { opacity: .8, duration: .04 }, 0.15)
    .to(streak2, { x: -1100, duration: .3, ease: 'power2.in' }, 0.15)
    .to(streak2, { opacity: 0, duration: .04 }, 0.43);

  var ti = 0.42;
  tl.to(ic, { o: 1, duration: 0.04, onUpdate: applyIcon }, ti)
    .to(ic, { s: ICS, duration: 0.2, ease: 'expo.in', onUpdate: applyIcon }, ti)
    .fromTo(iconSh, { attr: { transform: 'translate(0,0)' } }, { attr: { transform: 'translate(3,3)' }, duration: 0.2, ease: 'back.out(3)' }, ti + 0.2)
    .to(flash, { opacity: .35, duration: 0.02 }, ti + 0.2).to(flash, { opacity: 0, duration: 0.2 }, ti + 0.22)
    .fromTo(ring2, { attr: { r: 30, 'stroke-width': 8 }, opacity: .7 }, { attr: { r: 300, 'stroke-width': 1 }, opacity: 0, duration: 0.55, ease: 'power3.out' }, ti + 0.2)
    .to(glowEl, { opacity: .7, duration: .4, ease: 'power2.out' }, ti + 0.2)
    .to(accent, { opacity: 1, duration: 0.03 }, ti + 0.42)
    .to(accent, { x: 0, y: 0, rotation: 0, duration: 0.13, ease: 'expo.in' }, ti + 0.42)
    .to(ic, { s: ICS * 1.06, duration: 0.05, onUpdate: applyIcon }, ti + 0.55)
    .to(ic, { s: ICS, duration: 0.3, ease: 'elastic.out(1,0.45)', onUpdate: applyIcon }, ti + 0.6);
  shake(ti + 0.2, 9, 7, 0.3);
  shake(ti + 0.55, 6, 5, 0.2);

  var tm = ti + 1.15;
  tl.to(ic, { dx: 0, dy: 0, s: 1, duration: 0.42, ease: 'expo.inOut', onUpdate: applyIcon }, tm)
    .to(glowEl, { opacity: .35, duration: .4 }, tm);

  var t0 = tm + 0.34, step = 0.1;
  letterGroups.forEach(function (g, k) {
    var t = t0 + k * step;
    tl.to(g, { opacity: 1, duration: 0.04 }, t)
      .to(g, { scale: 1, y: 0, duration: 0.15, ease: 'expo.in' }, t)
      .to(g, { scale: 1.06, duration: 0.05, ease: 'power1.out' }, t + 0.15)
      .to(g, { scale: 1, duration: 0.12, ease: 'power2.out' }, t + 0.2)
      .fromTo(shadows[k], { x: 0, y: 0 }, { x: 3, y: 3, duration: 0.18, ease: 'back.out(3)' }, t + 0.15);
    shake(t + 0.15, 5 + k * 1.3, 6, 0.2);
  });

  var tb = t0 + 4 * step + 0.2;
  tl.fromTo('#fmBandClipRect', { attr: { x: 0, width: 0 } }, { attr: { x: 0, width: 380 }, duration: 0.32, ease: 'power4.out' }, tb)
    .fromTo(bandPoly, { x: -40, skewX: -25, transformOrigin: '0% 50%' }, { x: 0, skewX: 0, duration: 0.38, ease: 'power4.out' }, tb)
    .to(mineEls, { scaleY: 1, duration: 0.14, ease: 'back.out(3)', stagger: 0.035 }, tb + 0.12);
  shake(tb + 0.08, 4, 5, 0.18);

  var ta = tb + 0.55;
  tl.to(flash, { opacity: .85, duration: 0.03 }, ta)
    .to(flash, { opacity: 0, duration: 0.3, ease: 'power2.out' }, ta + 0.03)
    .fromTo(logo, { scale: 1 }, { scale: 1.08, duration: 0.05, svgOrigin: '186 106' }, ta)
    .to(logo, { scale: 1, duration: 0.55, ease: 'elastic.out(1,0.4)', svgOrigin: '186 106' }, ta + 0.05)
    .fromTo(ring, { attr: { r: 20 }, opacity: .9 }, { attr: { r: 420 }, opacity: 0, duration: 0.7, ease: 'power3.out' }, ta)
    .fromTo(ring2, { attr: { r: 20, 'stroke-width': 10 }, opacity: .8 }, { attr: { r: 320, 'stroke-width': 1 }, opacity: 0, duration: 0.6, ease: 'power3.out' }, ta + 0.02)
    .to(glowEl, { opacity: 1, duration: .08 }, ta)
    .to(glowEl, { opacity: .55, duration: 1.2, ease: 'power2.out' }, ta + 0.1);
  sparks.forEach(function (s) {
    var dx = Math.cos(s.a), dy = Math.sin(s.a), d0 = 6, d1 = d0 + s.len * 2.2;
    tl.fromTo(s.l, { attr: { x1: ix + dx * d0, y1: iy + dy * d0, x2: ix + dx * d0, y2: iy + dy * d0 }, opacity: 1 },
      { attr: { x1: ix + dx * d1 * 0.8, y1: iy + dy * d1 * 0.8, x2: ix + dx * d1, y2: iy + dy * d1 }, duration: 0.45, ease: 'power3.out' }, ta)
      .to(s.l, { opacity: 0, duration: 0.2 }, ta + 0.28);
  });
  shake(ta, 14, 9, 0.42);

  var th = ta + 0.7;
  tl.to(logo, { scale: 1.03, duration: 1.2, ease: 'none', svgOrigin: '186 106' }, th);
  var tg = th + 0.25;
  tl.set(glitchR, { opacity: .9, x: -4 }, tg).set(glitchB, { opacity: .9, x: 4 }, tg)
    .set(glitchR, { x: 3, y: -1 }, tg + 0.05).set(glitchB, { x: -3, y: 1 }, tg + 0.05)
    .set([glitchR, glitchB], { opacity: 0 }, tg + 0.11);
  // saída: logo sobe e a tela some, revelando o site
  var tout = th + 0.75;
  tl.to(wrap, { opacity: 0, duration: 0.45, ease: 'power2.inOut' }, tout)
    .to(logo, { scale: 0.92, duration: 0.45, ease: 'power2.in', svgOrigin: '186 106' }, tout);
  tl.timeScale(SPEED);

  var done = false;
  function finish() {
    if (done) return; done = true;
    root.classList.remove('fm-intro');
    if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
  }
  function skipIntro() {
    if (done) return;
    tl.pause();
    gsap.to(wrap, { opacity: 0, duration: 0.3, ease: 'power2.out', onComplete: finish });
  }
  wrap.addEventListener('click', skipIntro);
  document.addEventListener('keydown', function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { skipIntro(); document.removeEventListener('keydown', onKey); } });
  setTimeout(finish, 9000); // segurança

  window.__fmIntro = { tl: tl, finish: finish };
  requestAnimationFrame(function () { tl.play(0); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fmIntroRun); else fmIntroRun();
