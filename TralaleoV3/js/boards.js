function getCurrentBoard() {
  return boards.find(b => b.id === currentBoardId) || null;
}

function addBoard(name) {
  const id = createId('board');
  const board = {
    id,
    name: name || 'Untitled board',
    columns: [
      { id: createId('col'), title: 'To Do', cards: [] },
      { id: createId('col'), title: 'Doing', cards: [] },
      { id: createId('col'), title: 'Done', cards: [] }
    ]
  };
  boards.push(board);
  currentBoardId = id;
  saveBoards();
  renderBoardSelect();
  renderCurrentBoard();
}

function deleteCurrentBoard() {
  if (!currentBoardId) return;
  const idx = boards.findIndex(b => b.id === currentBoardId);
  if (idx === -1) return;

  boards.splice(idx, 1);
  currentBoardId = boards.length ? boards[0].id : null;

  saveBoards();
  renderBoardSelect();
  renderCurrentBoard();
}