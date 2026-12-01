// Creazione dinamica dell'interfaccia e visualizzazione del valore.
function createButton(label, ariaLabel, className) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.className = className;
  button.setAttribute('aria-label', ariaLabel);
  return button;
}

function createCounterUI(root) {
  const title = document.createElement('h1');
  title.textContent = 'Counter';

  const display = document.createElement('p');
  display.className = 'counter-value';
  display.setAttribute('aria-live', 'polite');

  const minus = createButton('−', 'Diminuisci', 'btn btn-minus');
  const plus = createButton('+', 'Aumenta', 'btn btn-plus');
  const reset = createButton('Reset', 'Azzera il counter', 'btn-reset');

  const controls = document.createElement('div');
  controls.className = 'controls';
  controls.append(minus, display, plus);

  const card = document.createElement('section');
  card.className = 'card';
  card.append(title, controls, reset);
  root.append(card);

  return { display, minus, plus, reset };
}

function renderCounter(display, value) {
  display.textContent = value;
  display.classList.toggle('negative', value < 0);
  display.classList.toggle('positive', value > 0);
}
