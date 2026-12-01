# Counter App

> **Fissa un traguardo. Conta ogni passo.**

Progetto start2impact: un contatore fatto in JavaScript, dentro una landing page.

**Link per provarlo: https://masterx567.github.io/counter-app/**

![Screenshot della landing page](img/screenshot.jpg)

## Descrizione

L'app mostra un numero che parte sempre da 0 quando apri la pagina. Con il pulsante **+** il numero aumenta di 1, con il pulsante **-** diminuisce di 1.

Ho aggiunto anche:
- un **obiettivo** da impostare, con una **barra di avanzamento** e un messaggio quando lo raggiungi
- la scelta del **passo** (1, 5 o 10)
- un pulsante **Reset** per tornare a 0
- il salvataggio dell'obiettivo con localStorage, così se ricarico la pagina resta impostato (il contatore invece riparte da 0, come richiesto)
- il numero diventa verde se è positivo e rosso se è negativo

## Come è fatto

Ho usato solo HTML, CSS e JavaScript, senza framework.
La pagina è una landing page; nella sezione "Prova il contatore" c'è un div vuoto e tutti gli elementi del contatore (titolo, numero e pulsanti) li creo con JavaScript.

- `index.html` → landing page (header, presentazione, contatore, funzioni, footer)
- `css/style.css` → stile
- `js/counter.js` → funzioni per cambiare il valore (incrementa, decrementa, reset, obiettivo, passo, percentuale)
- `js/main.js` → crea gli elementi del contatore e mostra valore, barra e messaggio
- `img/` → screenshot

## Come provarlo in locale

Scaricare il progetto e aprire `index.html` nel browser.

## Autore

Daniele Acunzo
