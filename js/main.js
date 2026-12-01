// creo gli elementi del contatore con JavaScript
const app = document.getElementById("app");

const titolo = document.createElement("h3");
titolo.innerText = "Il tuo contatore";

const valore = document.createElement("p");
valore.id = "valore";

const btnMeno = document.createElement("button");
btnMeno.innerText = "-";
btnMeno.className = "btn meno";

const btnPiu = document.createElement("button");
btnPiu.innerText = "+";
btnPiu.className = "btn piu";

const contenitore = document.createElement("div");
contenitore.className = "contenitore";
contenitore.appendChild(btnMeno);
contenitore.appendChild(valore);
contenitore.appendChild(btnPiu);

// pulsanti per scegliere di quanto aumentare o diminuire
const boxPasso = document.createElement("div");
boxPasso.className = "passo";
boxPasso.innerText = "Passo: ";

const passi = [1, 5, 10];
const btnPassi = [];

for (let i = 0; i < passi.length; i++) {
  const btn = document.createElement("button");
  btn.innerText = passi[i];
  btn.className = "btn-passo";
  if (passi[i] === passo) {
    btn.classList.add("attivo");
  }
  btn.addEventListener("click", function () {
    cambiaPasso(passi[i]);
    for (let j = 0; j < btnPassi.length; j++) {
      btnPassi[j].classList.remove("attivo");
    }
    btn.classList.add("attivo");
  });
  btnPassi.push(btn);
  boxPasso.appendChild(btn);
}

// obiettivo e barra di avanzamento
const boxObiettivo = document.createElement("div");
boxObiettivo.className = "obiettivo";

const labelObiettivo = document.createElement("label");
labelObiettivo.innerText = "Obiettivo: ";
labelObiettivo.htmlFor = "input-obiettivo";

const inputObiettivo = document.createElement("input");
inputObiettivo.type = "number";
inputObiettivo.min = "1";
inputObiettivo.id = "input-obiettivo";
inputObiettivo.value = obiettivo;
inputObiettivo.addEventListener("change", function () {
  cambiaObiettivo(Number(inputObiettivo.value));
  inputObiettivo.value = obiettivo;
});

boxObiettivo.appendChild(labelObiettivo);
boxObiettivo.appendChild(inputObiettivo);

const barra = document.createElement("div");
barra.className = "barra";
const riempimento = document.createElement("div");
riempimento.className = "riempimento";
barra.appendChild(riempimento);

const messaggio = document.createElement("p");
messaggio.className = "messaggio";

const btnReset = document.createElement("button");
btnReset.innerText = "Reset";
btnReset.className = "reset";

app.appendChild(titolo);
app.appendChild(contenitore);
app.appendChild(boxPasso);
app.appendChild(boxObiettivo);
app.appendChild(barra);
app.appendChild(messaggio);
app.appendChild(btnReset);

// mostra numero, colore, barra e messaggio
function mostraValore() {
  valore.innerText = count;

  if (count > 0) {
    valore.style.color = "green";
  } else if (count < 0) {
    valore.style.color = "red";
  } else {
    valore.style.color = "black";
  }

  riempimento.style.width = calcolaPercentuale() + "%";

  if (count >= obiettivo) {
    messaggio.innerText = "Obiettivo raggiunto!";
    riempimento.classList.add("completo");
  } else {
    const mancano = obiettivo - count;
    if (mancano === 1) {
      messaggio.innerText = "Manca 1 per l'obiettivo";
    } else {
      messaggio.innerText = "Mancano " + mancano + " per l'obiettivo";
    }
    riempimento.classList.remove("completo");
  }
}

btnPiu.addEventListener("click", incrementa);
btnMeno.addEventListener("click", decrementa);
btnReset.addEventListener("click", reset);

mostraValore();
