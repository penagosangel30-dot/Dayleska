(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const CH = $$('.chapter'), N = CH.length, menu = $('#menu'); let cur = -1, t, seq = 0, touched = false;
  CH.forEach((c, i) => { const b = document.createElement('button'); b.textContent = (i + 1) + '. ' + c.dataset.title; b.onclick = () => { go(i); menu.hidden = true }; menu.append(b) });
  $('#menuBtn').onclick = () => menu.hidden = !menu.hidden;
  function go(n) {
    n = Math.max(0, Math.min(N - 1, n)); if (n === cur) return; clearTimeout(t); const old = CH[cur]; cur = n;
    if (old) { old.classList.add('leaving'); t = setTimeout(() => show(n), 550) } else show(n)
  }
  function show(n) {
    CH.forEach((c, i) => { c.classList.remove('leaving'); c.classList.toggle('active', i === n) }); CH[n].scrollTop = 0;
    document.body.dataset.ch = n; $('#progress i').style.width = (n + 1) / N * 100 + '%'; $('#count').textContent = (n + 1) + ' / ' + N;
    $('#prev').disabled = n === 0; $('#next').disabled = n === N - 1; $$('#menu button').forEach((b, i) => b.classList.toggle('on', i === n));
    try { history.replaceState(null, '', '#' + (n + 1)) } catch (e) { }
    seq++; touched = false; $('#end').classList.remove('on');
    if (n === 3) reveal($$('#letter .ln'));
    if (n === 6) reveal($$('#c6 .fl,#c6 .fq'), () => setTimeout(() => { if (cur === 6) $('#end').classList.add('on') }, 3500));
    document.dispatchEvent(new CustomEvent('chapter', { detail: n }))
  }
  /* Revelación progresiva (la carta y el mensaje final) */
  function reveal(items, done) {
    const id = ++seq; items.forEach(e => e.classList.remove('in')); let k = 0;
    (function nx() {
      if (id !== seq) return; if (k >= items.length) { done && done(); return } const e = items[k++]; e.classList.add('in');
      if (!touched) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(nx, 1200 + e.textContent.length * 28)
    })();
  }
  $('#showAll').onclick = () => { seq++; $$('#letter .ln').forEach(e => e.classList.add('in')) };
  CH.forEach(c => ['wheel', 'touchmove'].forEach(ev => c.addEventListener(ev, () => touched = true, { passive: true })));
  $$('[data-go]').forEach(b => b.onclick = () => go(+b.dataset.go));
  $('#next').onclick = () => go(cur + 1); $('#prev').onclick = () => go(cur - 1); $('#again').onclick = () => go(0);
  document.addEventListener('keydown', e => { if (!$('#lb').hidden) return; if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1) });
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .15 });
  $$('.rv').forEach(e => io.observe(e));
  /* Partículas: estrellas y pétalos */
  const cv = $('#fx'), cx = cv.getContext('2d'), R = Math.random, rm = matchMedia('(prefers-reduced-motion:reduce)').matches, sm = innerWidth < 600; let W, H, D;
  const rs = () => { D = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * D; H = cv.height = innerHeight * D }; addEventListener('resize', rs); rs();
  const st = Array.from({ length: sm ? 70 : 130 }, () => ({ x: R(), y: R(), r: R() * 1.2 + .3, p: R() * 6.28, s: R() * .02 + .005 }));
  const np = i => ({ x: R(), y: i ? R() : -.05, s: R() * 6 + 6, v: R() * .0004 + .0004, w: R() * 6.28, a: R() * .4 + .25, r: R() * 6.28, rv: (R() - .5) * .02 });
  const pt = Array.from({ length: sm ? 12 : 22 }, () => np(1));
  function draw() {
    cx.clearRect(0, 0, W, H);
    st.forEach(s => { s.p += s.s; cx.fillStyle = 'rgba(248,240,242,' + (.25 + .5 * Math.abs(Math.sin(s.p))) + ')'; cx.beginPath(); cx.arc(s.x * W, s.y * H, s.r * D, 0, 6.28); cx.fill() });
    const gold = cur === 6, k = (cur === 0 || cur === 6) ? 1 : .55;
    pt.forEach((p, j) => {
      if (!rm) { p.y += p.v; p.w += .01; p.r += p.rv } if (p.y > 1.05) pt[j] = np(0);
      cx.save(); cx.translate(p.x * W + Math.sin(p.w) * 30 * D, p.y * H); cx.rotate(p.r); cx.fillStyle = (gold ? 'rgba(214,180,119,' : 'rgba(217,166,184,') + p.a * k + ')';
      cx.beginPath(); cx.ellipse(0, 0, p.s * D, p.s * .55 * D, 0, 0, 6.28); cx.fill(); cx.restore()
    });
    if (!rm) requestAnimationFrame(draw)
  }
  draw(); if (rm) addEventListener('resize', draw);
  const h = parseInt(location.hash.slice(1)); go(h >= 1 && h <= N ? h - 1 : 0);
})();
