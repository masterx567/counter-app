// creo gli elementi della pagina con JavaScript
const app = document.getElementById("app");

const titolo = document.createElement("h1");
titolo.innerText = "Il tuo contatore";

const valore = document.createElement("p");
valore.id = "valore";

const btnMeno = document.createElement("button");
btnMeno.innerText = "-";
btnMeno.className = "btn meno";

const btnPiu = document.createElement("button");
btnPiu.innerText = "+";
btnPiu.className = "btn piu";

const btnReset = document.createElement("button");
btnReset.innerText = "Reset";
btnReset.className = "reset";

const contenitore = document.createElement("div");
contenitore.className = "contenitore";
contenitore.appendChild(btnMeno);
contenitore.appendChild(valore);
contenitore.appendChild(btnPiu);

app.appendChild(titolo);
app.appendChild(contenitore);
app.appendChild(btnReset);

// mostra il numero e cambia colore se è positivo o negativo
function mostraValore() {
  valore.innerText = count;
  if (count > 0) {
    valore.style.color = "green";
  } else if (count < 0) {
    valore.style.color = "red";
  } else {
    valore.style.color = "black";
  }
}

btnPiu.addEventListener("click", incrementa);
btnMeno.addEventListener("click", decrementa);
btnReset.addEventListener("click", reset);

mostraValore();
