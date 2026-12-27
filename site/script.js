// Offres : masquées automatiquement après leur date de fin
const offres = document.querySelector('#offres');
const cartes = [...offres.querySelectorAll('[data-fin]')];
cartes.forEach(o => { o.hidden = new Date() > new Date(o.dataset.fin + 'T23:59:59'); });
offres.hidden = cartes.every(o => o.hidden);

// Aide au choix d'un massage
const choix = document.querySelector('.choix');
const boutons = [...choix.querySelectorAll('button')];
choix.hidden = false;
choix.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  boutons.forEach(x => x.setAttribute('aria-pressed', x === b));
  const envie = b.dataset.envie;
  let n = 0;
  document.querySelectorAll('.famille').forEach(f => {
    const items = [...f.querySelectorAll('li')];
    items.forEach(li => { li.hidden = envie !== '' && !li.dataset.envies.split(' ').includes(envie); if (!li.hidden) n++; });
    f.hidden = items.every(li => li.hidden);
  });
  document.querySelector('.resultat').textContent = envie ? `${n} massage${n > 1 ? 's' : ''} pour cette envie` : '';
});
