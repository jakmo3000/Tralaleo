const boardSelectEl = document.getElementById('boardSelect');
const deleteBoardBtn = document.getElementById('deleteBoardBtn');

function renderBoardSelect() {
  boardSelectEl.innerHTML = '';

  if (!boards.length) {
    const opt = document.createElement('option');
    opt.textContent = 'No boards';
    opt.value = '';
    boardSelectEl.appendChild(opt);
    boardSelectEl.disabled = true;
    deleteBoardBtn.disabled = true;
    return;
  }

  boardSelectEl.disabled = false;
  deleteBoardBtn.disabled = false;

  boards.forEach(board => {
    const opt = document.createElement('option');
    opt.value = board.id;
    opt.textContent = board.name;
    if (board.id === currentBoardId) opt.selected = true;
    boardSelectEl.appendChild(opt);
  });
}