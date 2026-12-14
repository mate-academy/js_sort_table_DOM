'use strict';

const headerRow = document.querySelector('thead tr');
const tbody = document.querySelector('tbody');

function getCellValue(row, columnIndex) {
  const cell = row.children[columnIndex];

  return cell ? cell.textContent.trim() : '';
}

function normalizeSalary(salary) {
  if (!salary) {
    return 0;
  }

  const cleaned = String(salary).replace(/[^0-9.-]/g, '');
  const number = Number(cleaned);

  return Number.isFinite(number) ? number : 0;
}

function compareValues(a, b, columnIndex) {
  if (columnIndex === 2) {
    return Number(a) - Number(b);
  }

  if (columnIndex === 3) {
    return normalizeSalary(a) - normalizeSalary(b);
  }

  return a.localeCompare(b);
}

function sortTAbleByColumn(columnIndex) {
  if (!tbody) {
    return;
  }

  const rows = Array.from(tbody.querySelectorAll('tr'));

  rows.sort((a, b) => {
    const valA = getCellValue(a, columnIndex);
    const valB = getCellValue(b, columnIndex);

    return compareValues(valA, valB, columnIndex);
  });

  tbody.append(...rows);
}

headerRow?.addEventListener('click', (e) => {
  const cell = e.target.closest('th');

  if (!cell) {
    return;
  }

  const headerElements = [...headerRow.children];
  const index = headerElements.indexOf(cell);

  if (index !== -1) {
    sortTAbleByColumn(index);
  }
});
