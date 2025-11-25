const boardContainerEl = document.getElementById('boardContainer');

function renderCurrentBoard() {
  boardContainerEl.innerHTML = '';
  const board = getCurrentBoard();
  if (!board) {
    const div = document.createElement('div');
    div.className = 'no-board';
    div.textContent = 'No boards yet. Create one.';
    boardContainerEl.appendChild(div);
    return;
  }

  board.columns.forEach(column => {
    const colEl = document.createElement('div');
    colEl.className = 'column';
    colEl.dataset.columnId = column.id;

    // --- COLUMN HEADER ---
    const header = document.createElement('div');
    header.className = 'column-header';

    const title = document.createElement('div');
    title.className = 'column-title';
    title.textContent = column.title;

    const delBtn = document.createElement('button');
    delBtn.textContent = '×';
    delBtn.addEventListener('click', () => {
      if (confirm('Delete this column?')) deleteColumn(column.id);
    });

    header.appendChild(title);
    header.appendChild(delBtn);
    colEl.appendChild(header);

    // --- CARD LIST / DROP AREA ---
    const cardsEl = document.createElement('div');
    cardsEl.className = 'cards';
    cardsEl.dataset.columnId = column.id;

    cardsEl.addEventListener('dragover', handleDragOver);
    cardsEl.addEventListener('dragleave', handleDragLeave);
    cardsEl.addEventListener('drop', handleDrop);

    if (!column.cards.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-placeholder';
      empty.textContent = 'Drop cards here or add one.';
      cardsEl.appendChild(empty);
    } else {
      column.cards.forEach((card, i) =>
        cardsEl.appendChild(renderCard(card, column.id, i))
      );
    }

    colEl.appendChild(cardsEl);

    // ============================================================
    // NEW — SIMPLE BUTTON THAT OPENS MODAL TO CREATE A CARD
    // ============================================================
    const addCardBtn = document.createElement('button');
    addCardBtn.className = 'add-card-btn';
    addCardBtn.textContent = '+ Add Card';
    addCardBtn.addEventListener('click', () => {
      openNewCardModal(column.id);
    });

    colEl.appendChild(addCardBtn);

    // Add entire column to board
    boardContainerEl.appendChild(colEl);
  });

  // --- ADD NEW COLUMN BLOCK ---
  const addColEl = document.createElement('div');
  addColEl.className = 'add-column';

  const label = document.createElement('div');
  label.textContent = 'Add column';

  const input = document.createElement('input');
  input.placeholder = 'Column name';

  const btn = document.createElement('button');
  btn.textContent = 'Add';
  btn.addEventListener('click', () => {
    const title = input.value.trim();
    if (!title) return input.focus();
    addColumnToCurrentBoard(title);
  });

  addColEl.appendChild(label);
  addColEl.appendChild(input);
  addColEl.appendChild(btn);

  boardContainerEl.appendChild(addColEl);
}
