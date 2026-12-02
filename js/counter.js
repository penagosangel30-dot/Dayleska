/* Contador real: calcula meses de calendario reales desde la fecha de inicio. */
const START = new Date(2026, 4, 1, 0, 0, 0); // 1 de mayo de 2026, hora local del dispositivo (mes 4 = mayo)
const Counter = (() => {
    function diff(n){
  if(n < START) return {m:0, d:0, h:0, mi:0, s:0};

  // Meses calendario completos
  let m = (n.getFullYear() - START.getFullYear()) * 12 + (n.getMonth() - START.getMonth());
  const anchor = k => new Date(START.getFullYear(), START.getMonth() + k, START.getDate(), 0, 0, 0);
  if(anchor(m) > n) m--;

  // Total de días transcurridos desde START
  const totalMs = n - START;
  const d = Math.floor(totalMs / 86400000);

  // Horas, minutos y segundos del día actual
  const r = Math.floor((n - new Date(n.getFullYear(), n.getMonth(), n.getDate(), 0, 0, 0)) / 1000);
  return {
    m,
    d,
    h: Math.floor(r / 3600),
    mi: Math.floor((r % 3600) / 60),
    s: r % 60
  };
}
    function init() {
        const box = document.getElementById('counter'), L = [['m', 'Meses'], ['d', 'Días'], ['h', 'Horas'], ['mi', 'Minutos'], ['s', 'Segundos']], el = {}, last = {};
        L.forEach(([k, n]) => { const c = document.createElement('div'); c.className = 'card'; c.innerHTML = '<b>0</b><span>' + n + '</span>'; box.append(c); el[k] = c.firstChild });
        const tick = () => { const v = diff(new Date()); L.forEach(([k]) => { if (last[k] !== v[k]) { last[k] = v[k]; el[k].textContent = (k === 'm' || k === 'd') ? v[k] : String(v[k]).padStart(2, '0'); el[k].classList.remove('tick'); void el[k].offsetWidth; el[k].classList.add('tick') } }) };
        tick(); setInterval(tick, 250);
    }
    if (typeof document !== 'undefined') init();
    return { diff };
})();
if (typeof module !== 'undefined') module.exports = { Counter, START };
