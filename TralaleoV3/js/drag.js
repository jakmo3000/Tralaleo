

function handleDragStart(e) {
  dragState.cardId = this.dataset.cardId;
  dragState.fromColumnId = this.dataset.columnId;
  e.dataTransfer.effectAllowed = 'move';
  setTimeout(() => (this.style.opacity = '0.4'), 0);
}

function handleDragEnd() {
  this.style.opacity = '1';
  document.querySelectorAll('.cards.drop-target')
    .forEach(el => el.classList.remove('drop-target'));
}

function handleDragOver(e) {
  e.preventDefault();
  this.classList.add('drop-target');
}

function handleDragLeave(e) {
  if (!this.contains(e.relatedTarget)) {
    this.classList.remove('drop-target');
  }
}

function handleDrop(e) {
  e.preventDefault();
  this.classList.remove('drop-target');

  const toColumnId = this.dataset.columnId;
  const cardId = dragState.cardId;
  const fromColumnId = dragState.fromColumnId;

  const board = getCurrentBoard();
  if (!board) return;

  const fromCol = board.columns.find(c => c.id === fromColumnId);
  const toCol = board.columns.find(c => c.id === toColumnId);
  if (!fromCol || !fromCol.cards || !toCol) return;

  toCol.cards = toCol.cards || [];
  const cards = Array.from(this.querySelectorAll('.card'));
  let toIndex = cards.length;
  const mouseY = e.clientY;

  for (let i = 0; i < cards.length; i++) {
    const rect = cards[i].getBoundingClientRect();
    if (mouseY < rect.top + rect.height / 2) {
      toIndex = i;
      break;
    }
  }

  moveCard(cardId, fromColumnId, toColumnId, toIndex);

  dragState.cardId = null;
  dragState.fromColumnId = null;
}
