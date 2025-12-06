function addCard(columnId, title, description) {
  const board = getCurrentBoard();
  if (!board) return;

  const col = board.columns.find(c => c.id === columnId);
  if (!col) return;

  // ensure cards array exists
  col.cards = col.cards || [];

  col.cards.push({
    id: createId('card'),
    title: title || 'Untitled card',
    description: description || ''
  });

  saveBoards();
  renderCurrentBoard();
}

function deleteCard(columnId, cardId) {
  const board = getCurrentBoard();
  if (!board) return;

  const col = board.columns.find(c => c.id === columnId);
  if (!col || !col.cards) return;

  const idx = col.cards.findIndex(c => c.id === cardId);
  if (idx === -1) return;

  col.cards.splice(idx, 1);

  saveBoards();
  renderCurrentBoard();
}

function moveCard(cardId, fromColumnId, toColumnId, toIndex) {
  const board = getCurrentBoard();
  if (!board) return;

  const fromCol = board.columns.find(c => c.id === fromColumnId);
  const toCol = board.columns.find(c => c.id === toColumnId);
  if (!fromCol || !fromCol.cards || !toCol) return;

  // ensure toCol has cards array
  toCol.cards = toCol.cards || [];

  const idx = fromCol.cards.findIndex(c => c.id === cardId);
  if (idx === -1) return;

  const [card] = fromCol.cards.splice(idx, 1);

  // clamp toIndex
  if (toIndex < 0 || toIndex > toCol.cards.length) {
    toCol.cards.push(card);
  } else {
    toCol.cards.splice(toIndex, 0, card);
  }

  saveBoards();
  renderCurrentBoard();
}

