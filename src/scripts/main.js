'use strict';

const tableTitle = document.querySelector('thead');

tableTitle.addEventListener('click', (e) => {
  const th = e.target;

  if (!e.target.closest('TH')) {
    return;
  }

  sortTable(th.cellIndex);
});

function sortTable(colNumb) {
  const tbody = document.querySelector('tbody');
  const rowsArray = [...tbody.rows];

  rowsArray.sort((a, b) => {
    const valueA = a.cells[colNumb].textContent.replace(/[$,]/g, '');
    const valueB = b.cells[colNumb].textContent.replace(/[$,]/g, '');

    if (Number.isNaN(Number(valueA))) {
      return valueA.localeCompare(valueB);
    }

    return valueA - valueB;
  });

  tbody.append(...rowsArray);
}
