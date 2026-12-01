# Counter App

### 🔗 [Prova l'applicazione live](https://masterx567.github.io/counter-app/)

Semplice applicazione web che simula un contatore: l'utente può aumentarne o diminuirne il valore con i pulsanti **+** e **−**.
Progetto realizzato per il corso JavaScript di start2impact.

![Screenshot dell'applicazione](img/screenshot.jpg)

## Funzionalità

- Valore iniziale del counter a **0**
- Pulsanti **+** e **−** per incrementare e decrementare
- Pulsante **Reset** per azzerare il valore
- **Salvataggio automatico** del valore in `localStorage` (resta dopo il ricaricamento della pagina)
- **Scorciatoie da tastiera**: `+` / `↑` per aumentare, `-` / `↓` per diminuire
- Colore del valore: verde se positivo, rosso se negativo
- Interfaccia accessibile (`aria-label`, `aria-live`, focus visibile)

## Tecnologie

- HTML5
- CSS3
- JavaScript puro (nessun framework o libreria)

L'intera interfaccia (titolo, valore e pulsanti) è creata dinamicamente con la manipolazione del DOM: `index.html` contiene solo il contenitore `#app`.

## Struttura del progetto

```
counter-app/
├── index.html      # Pagina con il contenitore #app
├── css/
│   └── style.css   # Stile dell'applicazione
├── js/
│   ├── counter.js  # Logica: cambio valore e salvataggio
│   ├── ui.js       # Interfaccia: creazione DOM e visualizzazione valore
│   └── main.js     # Avvio: collega logica, interfaccia ed eventi
└── img/
    └── screenshot.jpg
```

## Avvio in locale

```bash
git clone https://github.com/masterx567/counter-app.git
cd counter-app
```

Apri `index.html` nel browser (oppure usa un server locale, ad esempio l'estensione Live Server di VS Code).

## Autore

**Daniele Acunzo** — [GitHub](https://github.com/masterx567)
