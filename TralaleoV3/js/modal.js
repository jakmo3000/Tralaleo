// ===========================================================
//   CARD MODAL (ADD + EDIT)
// ===========================================================

let modalCard = null;          // null = adding new card, non-null = editing
let creatingColumnId = null;   // which column to add a new card into

// Modal elements
const modalOverlay = document.getElementById('modalOverlay');
const modalHeader  = document.getElementById('modalHeader'); // IMPORTANT
const modalTitle   = document.getElementById('modalTitle');
const modalDesc    = document.getElementById('modalDesc');
const modalSave    = document.getElementById('modalSave');
const modalCancel  = document.getElementById('modalCancel');

// -----------------------------------------------------------
//   OPEN MODAL TO CREATE NEW CARD
// -----------------------------------------------------------
function openNewCardModal(columnId) {
  modalCard = null;                 // signals ADD mode
  creatingColumnId = columnId;

  modalHeader.textContent = "Add Card";
  modalTitle.value = "";
  modalDesc.value = "";

  modalOverlay.style.display = "flex";
}

// -----------------------------------------------------------
//   OPEN MODAL TO EDIT EXISTING CARD
// -----------------------------------------------------------
function openCardModal(card) {
  modalCard = card;                 // signals EDIT mode
  creatingColumnId = null;

  modalHeader.textContent = "Edit Card";
  modalTitle.value = card.title;
  modalDesc.value = card.description || "";

  modalOverlay.style.display = "flex";
}

// -----------------------------------------------------------
//   CLOSE MODAL
// -----------------------------------------------------------
function closeCardModal() {
  modalOverlay.style.display = "none";
  modalCard = null;
  creatingColumnId = null;
}

// -----------------------------------------------------------
//   SAVE BUTTON HANDLER (ADD OR EDIT)
// -----------------------------------------------------------
modalSave.addEventListener('click', () => {
  const title = modalTitle.value.trim();
  const desc  = modalDesc.value.trim();

  // ADDING A NEW CARD
  if (modalCard === null) {
    addCard(creatingColumnId, title, desc);
  }

  // EDITING EXISTING CARD
  else {
    modalCard.title = title || "Untitled card";
    modalCard.description = desc;
    saveBoards();
    renderCurrentBoard();
  }

  closeCardModal();
});

// -----------------------------------------------------------
//   CANCEL BUTTON
// -----------------------------------------------------------
modalCancel.addEventListener('click', closeCardModal);

// -----------------------------------------------------------
//   CLICK OUTSIDE TO CLOSE
// -----------------------------------------------------------
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeCardModal();
});

// -----------------------------------------------------------
//   ESC KEY TO CLOSE
// -----------------------------------------------------------
document.addEventListener('keydown', e => {
  if (e.key === "Escape" && modalOverlay.style.display === "flex") {
    closeCardModal();
  }
});
