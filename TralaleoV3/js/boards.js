// board.js
// ======================================================
// BOARD STATE
// ======================================================

function createId(prefix) {
  return prefix + '_' + Math.random().toString(36).slice(2, 10);
}

// ======================================================
// GET CURRENT BOARD
// ======================================================

function getCurrentBoard() {
  return boards.find(b => b.id === currentBoardId) || null;
}

// ... rest of board management, column management, etc.


// ======================================================
// BOARD MANAGEMENT
// ======================================================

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
  const idx = boards.findIndex(b => b.id === currentBoardId);
  if (idx === -1) return;

  boards.splice(idx, 1);
  currentBoardId = boards.length ? boards[0].id : null;

  saveBoards();
  renderBoardSelect();
  renderCurrentBoard();
}

// ======================================================
// COLUMN MANAGEMENT
// ======================================================

function addColumnToCurrentBoard(title) {
  const board = getCurrentBoard();
  if (!board) return;

  board.columns.push({
    id: createId('col'),
    title,
    cards: []
  });

  saveBoards();
  renderCurrentBoard();
}

function deleteColumn(columnId) {
  const board = getCurrentBoard();
  if (!board) return;

  board.columns = board.columns.filter(col => col.id !== columnId);

  saveBoards();
  renderCurrentBoard();
}

function renameColumn(columnId, newTitle) {
  const board = getCurrentBoard();
  if (!board) return;

  const col = board.columns.find(c => c.id === columnId);
  if (!col) return;

  col.title = newTitle;

  saveBoards();
  renderCurrentBoard();
}

// ======================================================
// COLUMN REORDERING (used by drag+drop)
// ======================================================

function moveColumn(columnId, targetIndex) {
  const board = getCurrentBoard();
  if (!board) return;

  const cols = board.columns;
  const fromIndex = cols.findIndex(c => c.id === columnId);
  if (fromIndex === -1) return;

  const [moved] = cols.splice(fromIndex, 1);
  cols.splice(targetIndex, 0, moved);

  saveBoards();
  renderCurrentBoard();
}

// ======================================================
// CARD MANAGEMENT
// ======================================================

function addCard(columnId, text) {
  const board = getCurrentBoard();
  if (!board) return;

  const col = board.columns.find(c => c.id === columnId);
  if (!col) return;

  col.cards.push({
    id: createId('card'),
    text
  });

  saveBoards();
  renderCurrentBoard();
}

function deleteCard(columnId, cardId) {
  const board = getCurrentBoard();
  if (!board) return;

  const col = board.columns.find(c => c.id === columnId);
  if (!col) return;

  col.cards = col.cards.filter(card => card.id !== cardId);

  saveBoards();
  renderCurrentBoard();
}

function updateCard(columnId, cardId, newText) {
  const board = getCurrentBoard();
  if (!board) return;

  const col = board.columns.find(c => c.id === columnId);
  if (!col) return;

  const card = col.cards.find(card => card.id === cardId);
  if (!card) return;

  card.text = newText;

  saveBoards();
  renderCurrentBoard();
}

function moveCard(fromColId, toColId, fromIndex, toIndex) {
  const board = getCurrentBoard();
  if (!board) return;

  const fromCol = board.columns.find(c => c.id === fromColId);
  const toCol = board.columns.find(c => c.id === toColId);

  if (!fromCol || !toCol) return;

  const [card] = fromCol.cards.splice(fromIndex, 1);
  toCol.cards.splice(toIndex, 0, card);

  saveBoards();
  renderCurrentBoard();
}

// rename board
function renameCurrentBoard(newName) {
  const board = getCurrentBoard();
  if (!board) return;

  board.name = newName || "Untitled board";

  saveBoards();
  renderBoardSelect();
  renderCurrentBoard();
}

function getUniqueBoardName(baseName) {
  let name = baseName;
  let counter = 1;

  while (boards.some(b => b.name === name)) {
    name = `${baseName} ${counter}`;
    counter++;
  }

  return name;
}

