/* ===== Modo claro / oscuro ===== */
const botonTema = document.getElementById('tema');

function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  if (botonTema) {
    const oscuro = tema === 'oscuro';
    botonTema.setAttribute('aria-pressed', String(oscuro));
    botonTema.textContent = oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
  }
}

let temaGuardado = 'claro';
try {
  temaGuardado = localStorage.getItem('tema') || 'claro';
} catch (e) { /* sin almacenamiento: usamos claro */ }
aplicarTema(temaGuardado);

if (botonTema) {
  botonTema.addEventListener('click', () => {
    const nuevo = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    aplicarTema(nuevo);
    try { localStorage.setItem('tema', nuevo); } catch (e) {}
  });
}