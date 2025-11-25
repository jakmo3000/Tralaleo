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

  // --- HEADER (title + edit + delete) ---
  const header = document.createElement('div');
  header.className = 'card-header';

  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = card.title;

  const editBtn = document.createElement('button');
  editBtn.className = 'card-edit-btn';
  editBtn.textContent = 'Edit';
  editBtn.title = 'Edit card';
  editBtn.addEventListener('click', e => {
    e.stopPropagation();

    // NEW — update modal title
    document.querySelector('.modal h2').textContent = 'Edit Card';

    openCardModal(card);
  });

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
  header.appendChild(editBtn);
  header.appendChild(delBtn);
  cardEl.appendChild(header);

  // ===========================================================
  //   ONLY SHOW DETAILS TOGGLE IF DESCRIPTION EXISTS
  // ===========================================================
  const hasDescription =
    card.description &&
    card.description.trim() !== "";

  if (hasDescription) {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'card-toggle';
    toggleBtn.textContent = 'Show details ▼';

    const desc = document.createElement('div');
    desc.className = 'card-desc';
    desc.textContent = card.description;
    desc.style.display = 'none';

    toggleBtn.addEventListener('click', e => {
      e.stopPropagation();
      const hidden = desc.style.display === 'none';
      desc.style.display = hidden ? 'block' : 'none';
      toggleBtn.textContent = hidden ? 'Hide details ▲' : 'Show details ▼';
    });

    cardEl.appendChild(toggleBtn);
    cardEl.appendChild(desc);
  }

  return cardEl;
}
