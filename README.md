# Counter App

Progetto start2impact: un contatore fatto in JavaScript.

👉 **Link per provarlo: https://masterx567.github.io/counter-app/**

![screenshot](img/screenshot.jpg)

## Descrizione

L'app mostra un numero che parte da 0. Con il pulsante **+** il numero aumenta di 1, con il pulsante **-** diminuisce di 1.

Ho aggiunto anche:
- un pulsante **Reset** per tornare a 0
- il salvataggio del valore con localStorage, così se ricarico la pagina il numero rimane
- il numero diventa verde se è positivo e rosso se è negativo

## Come è fatto

Ho usato solo HTML, CSS e JavaScript, senza framework.
Nel file index.html c'è solo un div vuoto, tutti gli elementi (titolo, numero e pulsanti) li creo con JavaScript.

- `index.html` → pagina principale
- `css/style.css` → stile
- `js/counter.js` → funzioni per cambiare il valore (incrementa, decrementa, reset)
- `js/main.js` → crea gli elementi della pagina e mostra il valore
- `img/` → screenshot

## Come provarlo in locale

Scaricare il progetto e aprire `index.html` nel browser.

## Autore

Daniele Acunzo
