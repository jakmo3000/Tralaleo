 // ---------- Simple data model ----------

  const STORAGE_KEY = 'mini_trello_kanban_boards_v1';

  /**
   * boards = [
   *   {
   *     id: 'board_1',
   *     name: 'My Board',
   *     columns: [
   *       {
   *         id: 'col_1',
   *         title: 'To Do',
   *         cards: [
   *           { id: 'card_1', title: 'Task', description: 'Optional' }
   *         ]
   *       }
   *     ]
   *   }
   * ]
   */

  let boards = [];
  let currentBoardId = null;
  let dragState = {
    cardId: null,
    fromColumnId: null
  };

  function loadBoards() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed with example board
      boards = [
        {
          id: 'board_demo',
          name: 'Demo Board',
          columns: [
            {
              id: 'col_todo',
              title: 'To Do',
              cards: [
                { id: 'card_1', title: 'Try drag & drop', description: 'Drag this card into another column.' },
                { id: 'card_2', title: 'Create your own board', description: 'Use the header controls.' }
              ]
            },
            {
              id: 'col_doing',
              title: 'Doing',
              cards: []
            },
            {
              id: 'col_done',
              title: 'Done',
              cards: []
            }
          ]
        }
      ];
      currentBoardId = 'board_demo';
      saveBoards();
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      boards = parsed.boards || [];
      currentBoardId = parsed.currentBoardId || (boards[0] && boards[0].id) || null;
    } catch (e) {
      console.error('Failed to parse boards from localStorage', e);
      boards = [];
      currentBoardId = null;
    }
  }

  function saveBoards() {
    const payload = {
      boards,
      currentBoardId
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }

  function createId(prefix) {
    return prefix + '_' + Math.random().toString(36).slice(2, 10);
  }

  function getCurrentBoard() {
    return boards.find(b => b.id === currentBoardId) || null;
  }

  // ---------- Board management ----------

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
    if (boards.length) {
      currentBoardId = boards[0].id;
    } else {
      currentBoardId = null;
    }
    saveBoards();
    renderBoardSelect();
    renderCurrentBoard();
  }

  function addColumnToCurrentBoard(title) {
    const board = getCurrentBoard();
    if (!board) return;
    const col = {
      id: createId('col'),
      title: title || 'New column',
      cards: []
    };
    board.columns.push(col);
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

  function addCard(columnId, title, description) {
    const board = getCurrentBoard();
    if (!board) return;
    const column = board.columns.find(c => c.id === columnId);
    if (!column) return;
    const card = {
      id: createId('card'),
      title: title || 'Untitled card',
      description: description || ''
    };
    column.cards.push(card);
    saveBoards();
    renderCurrentBoard();
  }

  function deleteCard(columnId, cardId) {
    const board = getCurrentBoard();
    if (!board) return;
    const column = board.columns.find(c => c.id === columnId);
    if (!column) return;
    const idx = column.cards.findIndex(c => c.id === cardId);
    if (idx === -1) return;
    column.cards.splice(idx, 1);
    saveBoards();
    renderCurrentBoard();
  }

  function moveCard(cardId, fromColumnId, toColumnId, toIndex) {
    const board = getCurrentBoard();
    if (!board) return;
    const fromCol = board.columns.find(c => c.id === fromColumnId);
    const toCol = board.columns.find(c => c.id === toColumnId);
    if (!fromCol || !toCol) return;

    const cardIdx = fromCol.cards.findIndex(c => c.id === cardId);
    if (cardIdx === -1) return;
    const [card] = fromCol.cards.splice(cardIdx, 1);

    if (toIndex == null || toIndex < 0 || toIndex > toCol.cards.length) {
      toCol.cards.push(card);
    } else {
      toCol.cards.splice(toIndex, 0, card);
    }

    saveBoards();
    renderCurrentBoard();
  }

  // ---------- Rendering ----------

  const boardSelectEl = document.getElementById('boardSelect');
  const boardContainerEl = document.getElementById('boardContainer');
  const newBoardNameEl = document.getElementById('newBoardName');
  const addBoardBtn = document.getElementById('addBoardBtn');
  const deleteBoardBtn = document.getElementById('deleteBoardBtn');

  function renderBoardSelect() {
    boardSelectEl.innerHTML = '';
    if (!boards.length) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'No boards';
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
      if (board.id === currentBoardId) {
        opt.selected = true;
      }
      boardSelectEl.appendChild(opt);
    });
  }

  function renderCurrentBoard() {
    boardContainerEl.innerHTML = '';
    const board = getCurrentBoard();

    if (!board) {
      const div = document.createElement('div');
      div.className = 'no-board';
      div.textContent = 'No boards yet. Create one from the header.';
      boardContainerEl.appendChild(div);
      return;
    }

    board.columns.forEach(column => {
      const colEl = document.createElement('div');
      colEl.className = 'column';
      colEl.dataset.columnId = column.id;

      const header = document.createElement('div');
      header.className = 'column-header';
      const title = document.createElement('div');
      title.className = 'column-title';
      title.textContent = column.title;

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = '×';
      deleteBtn.title = 'Delete column';
      deleteBtn.addEventListener('click', () => {
        if (confirm('Delete this column and all cards in it?')) {
          deleteColumn(column.id);
        }
      });

      header.appendChild(title);
      header.appendChild(deleteBtn);
      colEl.appendChild(header);

      // cards container
      const cardsEl = document.createElement('div');
      cardsEl.className = 'cards';
      cardsEl.dataset.columnId = column.id;
      cardsEl.addEventListener('dragover', handleDragOver);
      cardsEl.addEventListener('dragleave', handleDragLeave);
      cardsEl.addEventListener('drop', handleDrop);

      if (!column.cards.length) {
        const placeholder = document.createElement('div');
        placeholder.className = 'empty-placeholder';
        placeholder.textContent = 'Drop cards here or add a new one.';
        cardsEl.appendChild(placeholder);
      } else {
        column.cards.forEach((card, index) => {
          const cardEl = renderCard(card, column.id, index);
          cardsEl.appendChild(cardEl);
        });
      }

      colEl.appendChild(cardsEl);

      // add card form
      const addCardEl = document.createElement('div');
      addCardEl.className = 'add-card';

      const titleInput = document.createElement('input');
      titleInput.type = 'text';
      titleInput.placeholder = 'Card title';

      const descInput = document.createElement('textarea');
      descInput.placeholder = 'Description (optional)';

      const addBtn = document.createElement('button');
      addBtn.textContent = 'Add card';
      addBtn.addEventListener('click', () => {
        const title = titleInput.value.trim();
        const desc = descInput.value.trim();
        if (!title) {
          titleInput.focus();
          return;
        }
        addCard(column.id, title, desc);
      });

      addCardEl.appendChild(titleInput);
      addCardEl.appendChild(descInput);
      addCardEl.appendChild(addBtn);
      colEl.appendChild(addCardEl);

      boardContainerEl.appendChild(colEl);
    });

    // add-column panel
    const addColEl = document.createElement('div');
    addColEl.className = 'add-column';

    const label = document.createElement('div');
    label.textContent = 'Add column';

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Column name';

    const button = document.createElement('button');
    button.textContent = 'Add';
    button.addEventListener('click', () => {
      const title = input.value.trim();
      if (!title) {
        input.focus();
        return;
      }
      addColumnToCurrentBoard(title);
    });

    addColEl.appendChild(label);
    addColEl.appendChild(input);
    addColEl.appendChild(button);

    boardContainerEl.appendChild(addColEl);
  }

  function renderCard(card, columnId, index) {
    const cardEl = document.createElement('div');
    cardEl.className = 'card';
    cardEl.draggable = true;
    cardEl.dataset.cardId = card.id;
    cardEl.dataset.columnId = columnId;
    cardEl.dataset.index = index;

    cardEl.addEventListener('dragstart', handleDragStart);
    cardEl.addEventListener('dragend', handleDragEnd);

    const header = document.createElement('div');
    header.className = 'card-header';

    const title = document.createElement('div');
    title.className = 'card-title';
    title.textContent = card.title;

    const delBtn = document.createElement('button');
    delBtn.className = 'card-delete';
    delBtn.title = 'Delete card';
    delBtn.textContent = '×';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (confirm('Delete this card?')) {
        deleteCard(columnId, card.id);
      }
    });

    header.appendChild(title);
    header.appendChild(delBtn);
    cardEl.appendChild(header);

    if (card.description) {
      const desc = document.createElement('div');
      desc.className = 'card-desc';
      desc.textContent = card.description;
      cardEl.appendChild(desc);
    }

    return cardEl;
  }

  // ---------- Drag & Drop handlers ----------

  function handleDragStart(e) {
    const cardId = this.dataset.cardId;
    const fromColumnId = this.dataset.columnId;
    dragState.cardId = cardId;
    dragState.fromColumnId = fromColumnId;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', cardId);
    setTimeout(() => {
      this.style.opacity = '0.4';
    }, 0);
  }

  function handleDragEnd() {
    this.style.opacity = '1';
    document
      .querySelectorAll('.cards.drop-target')
      .forEach(el => el.classList.remove('drop-target'));
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    this.classList.add('drop-target');
  }

  function handleDragLeave(e) {
    // Only clear if leaving the cards area entirely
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
    if (!cardId || !fromColumnId || !toColumnId) return;

    // Calculate index based on drop position
    const cards = Array.from(this.querySelectorAll('.card'));
    let toIndex = cards.length;
    const mouseY = e.clientY;

    for (let i = 0; i < cards.length; i++) {
      const rect = cards[i].getBoundingClientRect();
      const midY = rect.top + rect.height / 2;
      if (mouseY < midY) {
        toIndex = i;
        break;
      }
    }

    moveCard(cardId, fromColumnId, toColumnId, toIndex);
    dragState.cardId = null;
    dragState.fromColumnId = null;
  }

  // ---------- Event listeners ----------

  addBoardBtn.addEventListener('click', () => {
    const name = newBoardNameEl.value.trim();
    if (!name) {
      newBoardNameEl.focus();
      return;
    }
    addBoard(name);
    newBoardNameEl.value = '';
  });

  deleteBoardBtn.addEventListener('click', () => {
    if (!currentBoardId) return;
    const board = getCurrentBoard();
    const name = board ? board.name : 'this board';
    if (confirm(`Delete "${name}" and all its columns/cards?`)) {
      deleteCurrentBoard();
    }
  });

  boardSelectEl.addEventListener('change', () => {
    const id = boardSelectEl.value;
    currentBoardId = id || null;
    saveBoards();
    renderCurrentBoard();
  });

  // ---------- Init ----------

  loadBoards();
  renderBoardSelect();
  renderCurrentBoard();