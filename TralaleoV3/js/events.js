const newBoardNameEl = document.getElementById('newBoardName');
const addBoardBtn = document.getElementById('addBoardBtn');

document.getElementById("addBoardBtn").onclick = () => {
  let name = prompt("Enter a name for the new board:");

  if (!name) return;

  // Check for duplicate names
  const baseName = name;
  let counter = 1;
  while (boards.some(b => b.name === name)) {
    name = `${baseName} ${counter}`;
    counter++;
  }

  const newBoard = {
    id: createId("board"),
    name,
    columns: []
  };

  boards.push(newBoard);
  currentBoardId = newBoard.id;

  saveBoards();
  renderBoardSelect();
  renderCurrentBoard();
};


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

document.getElementById("renameBoardBtn").onclick = () => {
  const board = getCurrentBoard();
  if (!board) return;

  const newName = prompt("Enter new board name:", board.name);
  if (newName && newName.trim()) {
    renameCurrentBoard(newName.trim());
  }
};

