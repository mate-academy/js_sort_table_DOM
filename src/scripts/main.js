'use strict';

const table = document.querySelector('table');
const thead = table.querySelector('thead');
const tbody = table.querySelector('tbody');

function parseNumber(value) {
  return Number(value.replace(/[^0-9.-]+/g, ''));
}

function compareRows(rowA, rowB, columnIndex) {
  const textA = rowA.cells[columnIndex].textContent.trim();
  const textB = rowB.cells[columnIndex].textContent.trim();

  if (columnIndex === 2 || columnIndex === 3) {
    return parseNumber(textA) - parseNumber(textB);
  }

  return textA.localeCompare(textB);
}

thead.addEventListener('click', (e) => {
  const header = e.target.closest('th');

  if (!header) {
    return;
  }

  const columnIndex = header.cellIndex;
  const rows = Array.from(tbody.rows);

  rows.sort((rowA, rowB) => compareRows(rowA, rowB, columnIndex));
  tbody.append(...rows);
});
