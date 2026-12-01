// Avvio: collega logica e interfaccia.
function initApp() {
  const ui = createCounterUI(document.getElementById('app'));
  let value = loadCounter();

  function update(newValue) {
    value = newValue;
    saveCounter(value);
    renderCounter(ui.display, value);
  }

  ui.plus.addEventListener('click', () => update(changeCounter(value, 1)));
  ui.minus.addEventListener('click', () => update(changeCounter(value, -1)));
  ui.reset.addEventListener('click', () => update(0));

  document.addEventListener('keydown', (event) => {
    if (event.key === '+' || event.key === 'ArrowUp') update(changeCounter(value, 1));
    if (event.key === '-' || event.key === 'ArrowDown') update(changeCounter(value, -1));
  });

  renderCounter(ui.display, value);
}

document.addEventListener('DOMContentLoaded', initApp);
