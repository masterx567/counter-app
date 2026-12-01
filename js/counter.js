// Logica del counter: stato e modifica del valore, salvato in localStorage.
const STORAGE_KEY = 'counter-value';

function loadCounter() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  return Number.isInteger(saved) ? saved : 0;
}

function saveCounter(value) {
  localStorage.setItem(STORAGE_KEY, String(value));
}

function changeCounter(value, step) {
  return value + step;
}
