// valore del contatore, parte da quello salvato (se c'è) altrimenti da 0
let count = Number(localStorage.getItem("count")) || 0;

function incrementa() {
  count = count + 1;
  aggiorna();
}

function decrementa() {
  count = count - 1;
  aggiorna();
}

function reset() {
  count = 0;
  aggiorna();
}

// salva il valore e lo mostra a schermo
function aggiorna() {
  localStorage.setItem("count", count);
  mostraValore();
}
