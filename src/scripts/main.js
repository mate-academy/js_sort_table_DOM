'use strict';

// write code here

document.querySelector('thead').addEventListener('click', (e) => {
  const th = e.target.closest('TH');

  if (!th) {
    return;
  }

  const tBody = document.querySelector('tbody');
  const rows = [...tBody.rows];
  const columnIndex = th.cellIndex;

  const strValue = (row) => row.cells[columnIndex].textContent.trim();
  const numValue = (data) => +String(data).replace('$', '').replaceAll(',', '');

  rows.sort((a, b) => {
    const aString = strValue(a);
    const bString = strValue(b);

    const aNumber = numValue(aString);
    const bNumber = numValue(bString);

    if (!Number.isNaN(aNumber)) {
      return aNumber - bNumber;
    }

    return aString.localeCompare(bString);
  });

  tBody.append(...rows);
});
