const newBoardNameEl = document.getElementById('newBoardName');
const addBoardBtn = document.getElementById('addBoardBtn');

addBoardBtn.addEventListener('click', () => {
  const name = newBoardNameEl.value.trim();
  if (!name) return newBoardNameEl.focus();
  addBoard(name);
  newBoardNameEl.value = '';
});

deleteBoardBtn.addEventListener('click', () => {
  const board = getCurrentBoard();
  if (!board) return;
  if (confirm(`Delete "${board.name}" and all its cards?`)) deleteCurrentBoard();
});

boardSelectEl.addEventListener('change', () => {
  currentBoardId = boardSelectEl.value;
  saveBoards();
  renderCurrentBoard();
});