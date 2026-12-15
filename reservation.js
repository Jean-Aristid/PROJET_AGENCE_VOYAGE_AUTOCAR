'use strict';

const demo = document.querySelector('#booking-demo');
if (window.location.hash === '#simulation') {
  demo.open = true;
  document.querySelector('#simulation').scrollIntoView();
}

const form = document.querySelector('#booking-form');
const circuit = form.elements.circuit;
const travellers = form.elements.voyageurs;
const recap = document.querySelector('#booking-recap');
const summary = document.querySelector('#booking-summary');
const confirmation = document.querySelector('#booking-confirmed');
const status = document.querySelector('#booking-status');
const pay = document.querySelector('#booking-pay');
const money = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
const stock = new Map([...circuit.options].map(option => {
  const counter = document.querySelector('#stock-' + option.value);
  return [option.value, { counter, available: Number(counter.textContent) }];
}));
const requested = new URLSearchParams(window.location.search).get('circuit');
let selection;

if (stock.has(requested)) circuit.value = requested;
form.hidden = false;

function selectTrip() {
  const id = circuit.value;
  const count = Number(travellers.value);
  if (count > stock.get(id).available) {
    status.textContent = 'Ce départ ne dispose plus d’assez de places de test.';
    return;
  }
  const option = circuit.selectedOptions[0];
  selection = { id, count, total: Number(option.dataset.price) * count, name: option.textContent };
  summary.textContent = selection.name + ' · ' + count + ' voyageur(s) · ' + money.format(selection.total / 100);
  status.textContent = '';
  form.hidden = true;
  recap.hidden = false;
  pay.focus();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  selectTrip();
});

pay.addEventListener('click', () => {
  if (!selection) return;
  const departure = stock.get(selection.id);
  departure.available -= selection.count;
  departure.counter.textContent = departure.available;
  document.querySelector('#booking-reference').textContent =
    'Référence test ' + crypto.randomUUID().slice(0, 8).toUpperCase() + ' · ' + summary.textContent;
  selection = undefined;
  recap.hidden = true;
  confirmation.hidden = false;
  document.querySelector('#booking-restart').focus();
});

function backToForm() {
  selection = undefined;
  recap.hidden = true;
  confirmation.hidden = true;
  form.hidden = false;
  circuit.focus();
}

document.querySelector('#booking-back').addEventListener('click', backToForm);
document.querySelector('#booking-restart').addEventListener('click', backToForm);
