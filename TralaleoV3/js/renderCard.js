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

    // =======================================================
    // NEW: Open modal on card click (for editing/viewing details)
    // =======================================================
    cardEl.addEventListener('click', e => {
        // Prevent click if dragging or clicking delete/title buttons
        if (e.target.closest('.card-delete-btn') || e.target.closest('.card-title')) {
             return;
        }
        
        // When clicking the card body, open the modal
        openCardModal(card);
    });

    // --- HEADER (title + delete button) ---
    const header = document.createElement('div');
    header.className = 'card-header';

    const title = document.createElement('div');
    title.className = 'card-title';
    title.textContent = card.title;
    
    // --- DELETE BUTTON (Visible on Card Hover) ---
    // The previous 'edit' button slot is now a single-click 'delete' button
    const deleteBtnOnCard = document.createElement('button');
    deleteBtnOnCard.className = 'card-delete-btn'; // Using a new class name for clarity
    deleteBtnOnCard.textContent = '×'; 
    deleteBtnOnCard.title = 'Delete card';
    deleteBtnOnCard.addEventListener('click', e => {
        e.stopPropagation(); // Prevent card click handler from triggering modal
        if (confirm(`Are you sure you want to delete the card: "${card.title}"?`)) {
            deleteCard(columnId, card.id);
        }
    });

    // Append elements to header
    header.appendChild(title);
    header.appendChild(deleteBtnOnCard);
    cardEl.appendChild(header);

    // ===========================================================
    // OPTIONAL: Description icon if present
    // ===========================================================
    const hasDescription =
        card.description &&
        card.description.trim() !== "";

    if (hasDescription) {
        const descIcon = document.createElement('span');
        descIcon.className = 'card-has-desc-icon';
        descIcon.textContent = '📝'; 
        descIcon.style.fontSize = '12px';
        descIcon.style.color = '#5e6c84';
        descIcon.style.marginRight = '4px';
        descIcon.style.display = 'inline-block';
        title.prepend(descIcon); 
    }

    return cardEl;
}