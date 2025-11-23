function addCard(columnId, title, description) {
  const board = getCurrentBoard();
  const col = board.columns.find(c => c.id === columnId);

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
  const col = board.columns.find(c => c.id === columnId);

  const idx = col.cards.findIndex(c => c.id === cardId);
  col.cards.splice(idx, 1);

  saveBoards();
  renderCurrentBoard();
}

function moveCard(cardId, fromColumnId, toColumnId, toIndex) {
  const board = getCurrentBoard();
  const fromCol = board.columns.find(c => c.id === fromColumnId);
  const toCol = board.columns.find(c => c.id === toColumnId);

  const idx = fromCol.cards.findIndex(c => c.id === cardId);
  const [card] = fromCol.cards.splice(idx, 1);

  if (toIndex < 0 || toIndex > toCol.cards.length) {
    toCol.cards.push(card);
  } else {
    toCol.cards.splice(toIndex, 0, card);
  }

  saveBoards();
  renderCurrentBoard();
}