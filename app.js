'use strict';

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
const recap = document.querySelector('#recap');
const recapText = document.querySelector('#recap-text');
const quoteStatus = document.querySelector('#quote-status');

document.querySelectorAll('[data-trip]').forEach((link) => {
  link.addEventListener('click', () => {
    form.elements.destination.value = link.dataset.trip === 'Trajet sur mesure' ? '' : link.dataset.trip;
    form.elements.destination.setCustomValidity('');
    recap.hidden = true;
    quoteStatus.textContent = '';
  });
});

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
  quoteStatus.textContent = 'Le récapitulatif est prêt à télécharger.';
});

document.querySelector('#download').addEventListener('click', () => {
  const text = `Horizon Autocar — Récapitulatif de voyage\n\n${recapText.textContent}\n\nSimulation : aucune demande transmise.\n`;
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'recapitulatif-horizon-autocar.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
