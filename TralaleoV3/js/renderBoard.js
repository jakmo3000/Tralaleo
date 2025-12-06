const boardContainerEl = document.getElementById('boardContainer');

// single placeholder for column dragging
// NOTE: Placeholder styling must be defined in CSS
const columnPlaceholder = document.createElement('div');
columnPlaceholder.className = 'column-placeholder';

function renderCurrentBoard() {
    boardContainerEl.innerHTML = '';
    const board = getCurrentBoard();
    if (!board) {
        const div = document.createElement('div');
        div.className = 'no-board';
        div.textContent = 'No boards yet. Create one.';
        boardContainerEl.appendChild(div);
        return;
    }

    board.columns.forEach((column) => {
        const colEl = document.createElement('div');
        colEl.className = 'column';
        colEl.dataset.columnId = column.id;
        colEl.draggable = true;

        // --- COLUMN HEADER ---
        const header = document.createElement('div');
        header.className = 'column-header';

        const title = document.createElement('div');
        title.className = 'column-title';
        title.textContent = column.title;

        // click-to-edit title
        title.addEventListener('click', () => {
            const input = document.createElement('input');
            input.value = column.title;
            // NEW CLASS: Add a class for the in-line edit input
            input.className = 'column-title-input'; 
            input.addEventListener('blur', () => {
                const newTitle = input.value.trim();
                if (newTitle) renameColumn(column.id, newTitle);
                // After blur, re-render to display the new title div
                renderCurrentBoard(); 
            });
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') input.blur();
            });
            title.replaceWith(input);
            input.focus();
        });

        // Delete button for column (using an icon-like character)
        const delBtn = document.createElement('button');
        delBtn.textContent = 'X'; // Trello uses '...' or an icon here
        delBtn.title = 'Delete column';
        delBtn.addEventListener('click', () => {
            if (confirm('Delete this column?')) deleteColumn(column.id);
        });

        header.appendChild(title);
        header.appendChild(delBtn);
        colEl.appendChild(header);

        // --- CARD LIST ---
        const cardsEl = document.createElement('div');
        cardsEl.className = 'cards';
        cardsEl.dataset.columnId = column.id;

        cardsEl.addEventListener('dragover', handleDragOver);
        cardsEl.addEventListener('dragleave', handleDragLeave);
        cardsEl.addEventListener('drop', handleDrop);

        if (column.cards && column.cards.length > 0) {
            column.cards.forEach((card, i) => {
                cardsEl.appendChild(renderCard(card, column.id, i));
            });
        } else {
            const empty = document.createElement('div');
            empty.className = 'empty-placeholder';
            empty.textContent = 'Drop cards here or add one.';
            cardsEl.appendChild(empty);
        }

        colEl.appendChild(cardsEl);

        // --- ADD CARD BUTTON ---
        const addCardBtn = document.createElement('button');
        addCardBtn.className = 'add-card-btn';
        // MODIFIED: Text content is now 'Add Card' as CSS adds the '+'
        addCardBtn.textContent = 'Add a card'; 
        addCardBtn.addEventListener('click', () => openNewCardModal(column.id));
        colEl.appendChild(addCardBtn);

        // --- COLUMN DRAG ---
        colEl.addEventListener('dragstart', (e) => {
            colEl.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        });

        colEl.addEventListener('dragend', () => {
            colEl.classList.remove('dragging');
            columnPlaceholder.remove();
        });

        // append column
        boardContainerEl.appendChild(colEl);
    });

    // --- BOARD CONTAINER DRAGOVER (for column reordering) ---
   // --- BOARD CONTAINER DRAGOVER (for column reordering) ---
boardContainerEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    const dragging = document.querySelector('.dragging');
    if (!dragging) return;
    
    // !!! ADD THIS CHECK !!!
    if (!dragging.classList.contains('column')) return; 
    // !!! ADD THIS CHECK !!!
    
    const afterElement = getDragAfterElement(boardContainerEl, e.clientX);
    // ... rest of the column dragging logic ...
});

    boardContainerEl.addEventListener('drop', (e) => {
        e.preventDefault();
        const dragging = document.querySelector('.dragging');
        if (!dragging) return;

        const columns = Array.from(boardContainerEl.querySelectorAll('.column'));
        const columnId = dragging.dataset.columnId;
        const targetIndex = columns.findIndex(col => col.dataset.columnId === columnPlaceholder.nextSibling?.dataset.columnId);
        moveColumn(columnId, targetIndex >= 0 ? targetIndex : board.columns.length - 1);
        columnPlaceholder.remove();
    });

    // --- ADD NEW COLUMN BLOCK ---
    const addColEl = document.createElement('div');
    addColEl.className = 'add-column';

    // MODIFIED: Removed label/div to rely on the input placeholder and button style
    // const label = document.createElement('div');
    // label.textContent = 'Add column';

    const input = document.createElement('input');
    input.placeholder = 'Enter list title...'; // Trello-style placeholder

    const btn = document.createElement('button');
    btn.textContent = 'Add list'; // Trello-style text
    btn.addEventListener('click', () => {
        const title = input.value.trim();
        if (!title) return input.focus();
        addColumnToCurrentBoard(title);
    });

    // addColEl.appendChild(label); // Removed
    addColEl.appendChild(input);
    addColEl.appendChild(btn);
    boardContainerEl.appendChild(addColEl);

    onBoardChange(); // Update tab title after rendering
}

// --- HELPER FUNCTION FOR COLUMN DRAG ---
function getDragAfterElement(container, x) {
    const draggableElements = [...container.querySelectorAll('.column:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = x - box.left - box.width / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        }
        return closest;
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function updateBoardTitle(boardName) {
    // Update tab title
    document.title = boardName;

    // Optionally update header text somewhere
    const boardSelect = document.getElementById('boardSelect');
    const selectedOption = boardSelect.querySelector('option:checked');
    if (selectedOption) selectedOption.textContent = boardName;
}

// Call this whenever the board changes
function onBoardChange() {
    const board = getCurrentBoard();
    if (!board) return;
    updateBoardTitle(board.name);
}