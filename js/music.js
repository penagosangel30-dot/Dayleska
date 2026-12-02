/* Reproductor: solo suena cuando la persona lo activa. Si falta el archivo, lo avisa. */
const Music = (() => {
    const T = [{ n: 'Creo en Ti', a: 'Reik', src: 'assets/audio/creo-en-ti.mp3', c: 'assets/images/portada-creo-en-ti.jpg' },
    { n: 'Cuando Nadie Ve', a: 'Morat', src: 'assets/audio/cuando-nadie-ve.mp3', c: 'assets/images/portada-cuando-nadie-ve.jpg' }];
    const $ = s => document.querySelector(s), au = new Audio(); let i = 0, want = 0, vol = .7, missing = false, ft; au.preload = 'metadata'; au.volume = vol;
    const say = m => $('#pst').textContent = m;
    function ui(p) { $('#player').classList.toggle('playing', p); $('#pp').textContent = p ? '❚❚' : '▶'; document.querySelectorAll('.trk button').forEach((b, j) => b.textContent = (j === i && p) ? 'Pausar' : 'Escuchar') }
    function load(k) {
        i = k; missing = false; au.src = T[k].src; $('#pname').textContent = T[k].n + ' — ' + T[k].a; say('');
        const im = $('#pcover'); im.style.visibility = 'visible'; im.src = T[k].c; document.querySelectorAll('.trk').forEach((e, j) => e.classList.toggle('sel', j === k)); ui(false)
    }
    function play() {
        if (missing) { say('Falta agregar la canción: ' + T[i].src.split('/').pop()); return }
        au.play().catch(() => { if (!missing) say('No se pudo reproducir esta canción.') })
    }
    function fade(to, ms, cb) { clearInterval(ft); const f = au.volume, t0 = Date.now(); ft = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / ms); au.volume = f + (to - f) * k; if (k === 1) { clearInterval(ft); cb && cb() } }, 40) }
    function toggle() { au.paused ? (au.volume = vol, play()) : au.pause() }
    function pick(k) {
        if (k === i) { toggle(); return }
        if (au.paused) { load(k); au.volume = vol; play() } else fade(0, 500, () => { load(k); au.volume = 0; play(); fade(vol, 700) })
    }
    au.onerror = () => { missing = true; say('Falta agregar la canción: ' + T[i].src.split('/').pop()); ui(false) };
    au.onplaying = () => { say(''); ui(true) }; au.onpause = () => ui(false); au.onended = () => pick((i + 1) % T.length);
    $('#pcover').onerror = e => e.target.style.visibility = 'hidden';
    $('#pp').onclick = toggle; $('#pnext').onclick = () => pick((i + 1) % T.length); $('#pprev').onclick = () => pick((i + T.length - 1) % T.length);
    $('#pvol').oninput = e => { vol = +e.target.value; au.volume = vol };
    T.forEach((t, k) => {
        const d = document.createElement('div'); d.className = 'trk'; d.innerHTML = '<div class="cov"><img alt="" src="' + t.c + '"></div><b>' + t.n + '</b><small>' + t.a + '</small><br><button>Escuchar</button>';
        d.querySelector('img').onerror = e => e.target.style.visibility = 'hidden'; d.querySelector('button').onclick = () => pick(k); $('#tracks').append(d)
    });
    load(0);
    /* Capítulo 3 (recuerdos) → "Cuando Nadie Ve"; el resto → "Creo en Ti" (solo cambia sola si ya está sonando) */
    document.addEventListener('chapter', e => { const w = e.detail === 2 ? 1 : 0; if (w === want) return; want = w; if (w === i) return; au.paused ? load(w) : pick(w) });
    return { pick, toggle };
})();
