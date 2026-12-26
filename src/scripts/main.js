'use strict';

const thead = document.querySelector('thead');
const tbody = document.querySelector('tbody');

const parseNumber = (text) => Number(text.replace(/[^0-9.-]+/g, ''));

thead.addEventListener('click', (e) => {
  const th = e.target.closest('th');

  if (!th) {
    return;
  }

  const colIndex = th.cellIndex;
  const rows = [...tbody.rows];

  rows.sort((rowA, rowB) => {
    const valA = rowA.cells[colIndex].textContent.trim();
    const valB = rowB.cells[colIndex].textContent.trim();

    if (colIndex === 2 || colIndex === 3) {
      return parseNumber(valA) - parseNumber(valB);
    }

    return valA.localeCompare(valB);
  });

  tbody.append(...rows);
});
