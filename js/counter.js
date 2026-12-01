// dati del contatore, letti da localStorage se ci sono
let count = Number(localStorage.getItem("count")) || 0;
let obiettivo = Number(localStorage.getItem("obiettivo")) || 10;
let passo = 1;

function incrementa() {
  count = count + passo;
  aggiorna();
}

function decrementa() {
  count = count - passo;
  aggiorna();
}

function reset() {
  count = 0;
  aggiorna();
}

function cambiaPasso(nuovoPasso) {
  passo = nuovoPasso;
}

function cambiaObiettivo(nuovoObiettivo) {
  // accetto solo numeri interi maggiori di 0
  if (Number.isInteger(nuovoObiettivo) && nuovoObiettivo > 0) {
    obiettivo = nuovoObiettivo;
    aggiorna();
  }
}

// percentuale verso l'obiettivo, tra 0 e 100
function calcolaPercentuale() {
  const percentuale = (count / obiettivo) * 100;
  return Math.min(Math.max(percentuale, 0), 100);
}

// salva i dati e aggiorna lo schermo
function aggiorna() {
  localStorage.setItem("count", count);
  localStorage.setItem("obiettivo", obiettivo);
  mostraValore();
}
