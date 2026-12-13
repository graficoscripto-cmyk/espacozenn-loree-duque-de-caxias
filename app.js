(() => {
  const nav = document.getElementById('nav');
  let y0 = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - y0) < 6) return;
    nav.classList.toggle('some', y > y0 && y > 120);
    y0 = y;
  }, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('some'));

  // Pedras: cada toque tira um peso e abre o lótus
  const pedras = [...document.querySelectorAll('.pedra')];
  const cena = document.getElementById('cena');
  const estado = document.getElementById('estado');
  const pesos = () => {
    const fora = pedras.filter(p => p.getAttribute('aria-pressed') === 'true').length;
    cena.style.setProperty('--a', fora / pedras.length);
    const resta = pedras.length - fora;
    estado.textContent = resta === 0 ? 'Leve. É assim que a gente quer te ver sair.'
      : resta === 1 ? 'Falta só 1 pedra.' : resta + ' pedras nas costas.';
  };
  pedras.forEach(p => p.addEventListener('click', () => {
    p.setAttribute('aria-pressed', p.getAttribute('aria-pressed') !== 'true');
    pesos();
  }));

  // Respiro guiado
  const bolha = document.getElementById('bolha');
  const txt = document.getElementById('bolha-txt');
  let rodando = false;
  const espera = ms => new Promise(r => setTimeout(r, ms));
  bolha.addEventListener('click', async () => {
    if (rodando) return;
    rodando = true;
    for (let i = 0; i < 3; i++) {
      bolha.classList.add('puxa'); txt.textContent = 'Puxe o ar'; await espera(4000);
      bolha.classList.remove('puxa'); txt.textContent = 'Solte'; await espera(4000);
    }
    txt.textContent = 'De novo?';
    rodando = false;
  });

  // Monte seu atendimento
  const form = document.getElementById('form');
  const fim = document.getElementById('fim');
  const previa = document.getElementById('previa');
  const enviar = document.getElementById('enviar');
  const monta = () => {
    const d = new FormData(form);
    // terça fecha às 17h
    fim.disabled = d.get('dia') === 'terça';
    if (fim.disabled && fim.checked) form.querySelector('[value="à tarde"]').checked = true;
    const f = new FormData(form);
    const onde = f.getAll('onde');
    const msg = `Olá! Vim pelo site e quero marcar: ${f.get('tipo')}, ${f.get('dia')}, ${f.get('hora')}.` +
      (onde.length ? ` Pesa mais: ${onde.join(', ')}.` : '') + ' Tem horário?';
    previa.textContent = msg;
    enviar.href = 'https://wa.me/5521974221580?text=' + encodeURIComponent(msg);
  };
  form.addEventListener('change', monta);
  monta();

  const hoje = String(new Date().getDay());
  document.querySelectorAll('tr[data-d]').forEach(tr => {
    if (tr.dataset.d.split(' ').includes(hoje)) tr.classList.add('hoje');
  });
})();
