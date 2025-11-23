function addColumnToCurrentBoard(title) {
  const board = getCurrentBoard();
  if (!board) return;

  board.columns.push({
    id: createId('col'),
    title: title || 'New column',
    cards: []
  });

  saveBoards();
  renderCurrentBoard();
}

function deleteColumn(columnId) {
  const board = getCurrentBoard();
  if (!board) return;

  const idx = board.columns.findIndex(c => c.id === columnId);
  if (idx === -1) return;

  board.columns.splice(idx, 1);
  saveBoards();
  renderCurrentBoard();
}