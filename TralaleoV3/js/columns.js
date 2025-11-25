function renderColumn(column, colIndex) {
  const columnEl = document.createElement('div');
  columnEl.className = 'column';
  columnEl.dataset.columnId = column.id;

  // --- COLUMN HEADER ---
  const header = document.createElement('div');
  header.className = 'column-header';

  const titleEl = document.createElement('div');
  titleEl.className = 'column-title';
  titleEl.textContent = column.title;

  const delBtn = document.createElement('button');
  delBtn.className = 'column-delete';
  delBtn.textContent = '×';
  delBtn.title = 'Delete column';
  delBtn.addEventListener('click', () => {
    if (confirm('Delete this column?')) {
      deleteColumn(column.id);
    }
  });

  header.appendChild(titleEl);
  header.appendChild(delBtn);
  columnEl.appendChild(header);

  // --- CARDS LIST ---
  const cardList = document.createElement('div');
  cardList.className = 'card-list';
  cardList.dataset.columnId = column.id;

  column.cards.forEach((card, idx) => {
    const cardEl = renderCard(card, column.id, idx);
    cardList.appendChild(cardEl);
  });

  columnEl.appendChild(cardList);

  // ===========================================================
  //   NEW: SINGLE BUTTON AT BOTTOM TO ADD CARDS (open modal)
  // ===========================================================
  const addBtn = document.createElement('button');
  addBtn.className = 'add-card-btn';
  addBtn.textContent = '+ Add Card';

  addBtn.addEventListener('click', () => {
    openNewCardModal(column.id);
  });

  columnEl.appendChild(addBtn);

  return columnEl;
}
