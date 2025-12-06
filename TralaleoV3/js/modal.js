// ===========================================================
//   CARD MODAL (ADD + EDIT)
// ===========================================================

let modalCard = null;          // null = adding new card, non-null = editing
let creatingColumnId = null;   // which column to add a new card into

// Modal elements
const modalOverlay  = document.getElementById('modalOverlay');
// FIX: modalHeader now acts as the editable title input field
const modalHeader   = document.getElementById('modalHeader'); 
// FIX: modalTitle is removed from HTML, so we remove the reference here
// const modalTitle   = document.getElementById('modalTitle');
const modalDesc     = document.getElementById('modalDesc');
const modalSave     = document.getElementById('modalSave');
const modalCancel   = document.getElementById('modalCancel');
// NEW: Delete button
const modalDelete   = document.getElementById('modalDelete'); 

// -----------------------------------------------------------
//   OPEN MODAL TO CREATE NEW CARD
// -----------------------------------------------------------
function openNewCardModal(columnId) {
  modalCard = null;                 // signals ADD mode
  creatingColumnId = columnId;

  // FIX: Use modalHeader for title input
  modalHeader.value = ""; 
  modalHeader.placeholder = "Enter card title...";
  modalDesc.value = "";

  // Hide Delete button when adding a new card
  modalDelete.style.display = "none";

  modalOverlay.style.display = "flex";
}

// -----------------------------------------------------------
//   OPEN MODAL TO EDIT EXISTING CARD
// -----------------------------------------------------------
function openCardModal(card) {
  // NOTE: The card object passed here now includes card.columnId
  modalCard = card;                 // signals EDIT mode
  creatingColumnId = null;

  // FIX: Use modalHeader for title input
  modalHeader.value = card.title;
  modalHeader.placeholder = "Card Title";
  modalDesc.value = card.description || "";

  // Show Delete button in edit mode
  modalDelete.style.display = "inline-block";

  modalOverlay.style.display = "flex";
}

// -----------------------------------------------------------
//   CLOSE MODAL
// -----------------------------------------------------------
function closeCardModal() {
  modalOverlay.style.display = "none";
  modalCard = null;
  creatingColumnId = null;
}

// -----------------------------------------------------------
//   SAVE BUTTON HANDLER (ADD OR EDIT)
// -----------------------------------------------------------
modalSave.addEventListener('click', () => {
  // FIX: Use modalHeader.value for the title
  const title = modalHeader.value.trim();
  const desc  = modalDesc.value.trim();

  // Prevent saving if title is empty
  if (!title) {
    alert("Please enter a title for the card.");
    return;
  }

  // ADDING A NEW CARD
  if (modalCard === null) {
    addCard(creatingColumnId, title, desc);
  }

  // EDITING EXISTING CARD
  else {
    modalCard.title = title;
    modalCard.description = desc;
    saveBoards();
    renderCurrentBoard();
  }

  closeCardModal();
});

// -----------------------------------------------------------
//   DELETE BUTTON HANDLER
// -----------------------------------------------------------
modalDelete.addEventListener('click', () => {
  // This button is only visible in EDIT mode (modalCard is not null)
  if (modalCard && confirm(`Are you sure you want to delete the card: "${modalCard.title}"?`)) {
    // We use the columnId that was passed to openCardModal() from renderCard
    deleteCard(modalCard.columnId, modalCard.id); 
    closeCardModal();
  }
});

// -----------------------------------------------------------
//   CANCEL BUTTON
// -----------------------------------------------------------
modalCancel.addEventListener('click', closeCardModal);

// -----------------------------------------------------------
//   CLICK OUTSIDE TO CLOSE
// -----------------------------------------------------------
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeCardModal();
});

// -----------------------------------------------------------
//   ESC KEY TO CLOSE
// -----------------------------------------------------------
document.addEventListener('keydown', e => {
  if (e.key === "Escape" && modalOverlay.style.display === "flex") {
    closeCardModal();
  }
});