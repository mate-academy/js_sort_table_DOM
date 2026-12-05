'use strict';

// write code here
const tableHeaders = [...document.querySelectorAll('thead tr th')];
const tableBodyRows = [...document.querySelectorAll('tbody tr')];
const tableBody = document.querySelector('tbody');

tableHeaders.forEach((header, index) => {
  header.addEventListener('click', () => clickHandleString(index));
});

function clickHandleString(i) {
  tableBodyRows.sort((a, b) => {
    const dataA = a.querySelectorAll('td')[i].textContent;
    const dataB = b.querySelectorAll('td')[i].textContent;

    const numberA = !isNaN(dataA) ? dataA : dataA.slice(1).replaceAll(',', '');
    const numberB = !isNaN(dataB) ? dataB : dataB.slice(1).replaceAll(',', '');

    if (!isNaN(Number(numberA)) && !isNaN(Number(numberB))) {
      return numberA - numberB;
    }

    return dataA.localeCompare(dataB);
  });

  tableBody.append(...tableBodyRows);
}
