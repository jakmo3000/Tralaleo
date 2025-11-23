function renderCard(card, columnId, index) {
  const cardEl = document.createElement('div');
  cardEl.className = 'card';
  cardEl.draggable = true;
  cardEl.dataset.cardId = card.id;
  cardEl.dataset.columnId = columnId;
  cardEl.dataset.index = index;

  // drag handlers
  cardEl.addEventListener('dragstart', handleDragStart);
  cardEl.addEventListener('dragend', handleDragEnd);

  // --- HEADER (title + delete) ---
  const header = document.createElement('div');
  header.className = 'card-header';

  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = card.title;

  // --- EDIT CARD TITLE ON DOUBLE CLICK ---
  title.addEventListener('dblclick', () => {
    const input = document.createElement('input');
    input.type = 'text';
    input.value = card.title;
    input.className = 'card-edit-input';

    header.replaceChild(input, title);
    input.focus();

    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') finish();
      if (e.key === 'Escape') cancel();
    });
    input.addEventListener('blur', finish);

    function finish() {
      const newTitle = input.value.trim();
      if (newTitle) card.title = newTitle;
      saveBoards();
      renderCurrentBoard();
    }
    function cancel() {
      renderCurrentBoard();
    }
  });

  // delete button
  const delBtn = document.createElement('button');
  delBtn.className = 'card-delete';
  delBtn.title = 'Delete card';
  delBtn.textContent = '×';
  delBtn.addEventListener('click', e => {
    e.stopPropagation();
    if (confirm('Delete this card?')) {
      deleteCard(columnId, card.id);
    }
  });

  header.appendChild(title);
  header.appendChild(delBtn);
  cardEl.appendChild(header);

  // --- DESCRIPTION WITH DROPDOWN TOGGLE ---
  const desc = document.createElement('div');
  desc.className = 'card-desc';
  desc.textContent = card.description || '';
  desc.style.display = 'none';

  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'card-toggle';
  toggleBtn.type = 'button';
  toggleBtn.textContent = 'Show details ▼';

  toggleBtn.addEventListener('click', e => {
    e.stopPropagation();
    const isHidden = desc.style.display === 'none';
    desc.style.display = isHidden ? 'block' : 'none';
    toggleBtn.textContent = isHidden ? 'Hide details ▲' : 'Show details ▼';
  });

  // --- EDIT DESCRIPTION ON DOUBLE CLICK ---
  desc.addEventListener('dblclick', () => {
    const textarea = document.createElement('textarea');
    textarea.value = card.description || '';
    textarea.className = 'card-edit-textarea';

    cardEl.replaceChild(textarea, desc);
    textarea.focus();

    textarea.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        finish();
      }
      if (e.key === 'Escape') cancel();
    });
    textarea.addEventListener('blur', finish);

    function finish() {
      const newDesc = textarea.value.trim();
      card.description = newDesc;
      saveBoards();
      renderCurrentBoard();
    }
    function cancel() {
      renderCurrentBoard();
    }
  });

  // attach toggle + description
  cardEl.appendChild(toggleBtn);
  cardEl.appendChild(desc);

  return cardEl;
}
