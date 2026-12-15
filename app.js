'use strict';

const menu = document.querySelector('#site-menu');
const menuToggle = menu.querySelector('summary');

document.addEventListener('click', (event) => {
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', (event) => {
  if (menu.open && event.key === 'Escape') {
    event.preventDefault();
    menu.open = false;
    menuToggle.focus();
  }
});

const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-region]')];
const filterStatus = document.querySelector('#filter-status');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const region = button.dataset.filter;
    filters.forEach((filter) => {
      filter.setAttribute('aria-pressed', String(filter === button));
    });
    cards.forEach((card) => {
      card.hidden = region !== 'all' && card.dataset.region !== region;
    });
    const count = cards.filter((card) => !card.hidden).length;
    filterStatus.textContent = count === 1 ? '1 circuit affiché.' : `${count} circuits affichés.`;
  });
});

const form = document.querySelector('#quote-form');
if (form) {
  const recap = document.querySelector('#recap');
  const recapText = document.querySelector('#recap-text');
  const quoteStatus = document.querySelector('#quote-status');
  const whatsapp = document.querySelector('#quote-whatsapp');
  const whatsappBase = whatsapp.href;

  const destinations = new Map([
    ['colmar', 'Colmar et les villages alsaciens'],
    ['annecy', 'Annecy entre lac et montagnes'],
    ['bruxelles', 'Un week-end à Bruxelles'],
  ]);
  const circuit = new URLSearchParams(window.location.search).get('circuit');
  if (destinations.has(circuit)) {
    form.elements.destination.value = destinations.get(circuit);
  }

  form.addEventListener('input', (event) => {
    event.target.setCustomValidity('');
    recap.hidden = true;
    quoteStatus.textContent = '';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const departure = form.elements.departure;
    const destination = form.elements.destination;
    for (const field of [departure, destination]) {
      if (!field.value.trim()) {
        field.setCustomValidity('Veuillez renseigner ce champ.');
        field.reportValidity();
        return;
      }
    }
    const date = new Date(`${form.elements.date.value}T12:00:00`);
    const formattedDate = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(date);
    const notes = form.elements.notes.value.trim();
    const lines = [
      `Départ : ${departure.value.trim()}`,
      `Destination : ${destination.value.trim()}`,
      `Date souhaitée : ${formattedDate}`,
      `Voyageurs : ${form.elements.passengers.value}`,
    ];
    if (notes) lines.push(`Précisions : ${notes}`);
    recapText.textContent = lines.join('\n');
    recap.hidden = false;
    const message = 'Bonjour Horizon Autocar, je souhaite un devis pour une location d’autocar.\n\n' + recapText.textContent;
    const link = new URL(whatsappBase);
    link.searchParams.set('text', message);
    whatsapp.href = link.href;
    quoteStatus.textContent = 'Le récapitulatif est prêt à envoyer sur WhatsApp ou à télécharger.';
  });

  document.querySelector('#download').addEventListener('click', () => {
    const text = `Horizon Autocar — Récapitulatif de voyage\n\n${recapText.textContent}\n\nDemande de devis de location d’autocar\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'recapitulatif-horizon-autocar.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
