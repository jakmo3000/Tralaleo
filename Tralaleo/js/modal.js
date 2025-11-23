// ===========================================================
//   CARD EDITING MODAL (TITLE + DESCRIPTION)
//   Works with your non-module global scripts
// ===========================================================

let modalCard = null;

// Get modal elements
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalSave = document.getElementById('modalSave');
const modalCancel = document.getElementById('modalCancel');

// -----------------------------------------------------------
//   OPEN MODAL FOR A SPECIFIC CARD
// -----------------------------------------------------------
function openCardModal(card) {
  modalCard = card;

  // Populate fields
  modalTitle.value = card.title;
  modalDesc.value = card.description || "";

  // Show modal
  modalOverlay.style.display = "flex";
}

// -----------------------------------------------------------
//   CLOSE MODAL WITHOUT SAVING
// -----------------------------------------------------------
function closeCardModal() {
  modalOverlay.style.display = "none";
  modalCard = null;
}

// -----------------------------------------------------------
//   SAVE CHANGES BACK INTO THE CARD
// -----------------------------------------------------------
modalSave.addEventListener('click', () => {
  if (!modalCard) return;

  const newTitle = modalTitle.value.trim();
  const newDesc = modalDesc.value.trim();

  // Update card
  modalCard.title = newTitle || "Untitled card";
  modalCard.description = newDesc;

  // Persist + rerender
  saveBoards();
  renderCurrentBoard();

  closeCardModal();
});

// -----------------------------------------------------------
//   CANCEL EDITING
// -----------------------------------------------------------
modalCancel.addEventListener('click', () => {
  closeCardModal();
});

// -----------------------------------------------------------
//   CLOSE MODAL IF USER CLICKS OUTSIDE BOX
// -----------------------------------------------------------
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) {
    closeCardModal();
  }
});

// ===========================================================
//   OPTIONAL: CLOSE MODAL ON ESC KEY
// ===========================================================
document.addEventListener('keydown', e => {
  if (e.key === "Escape" && modalOverlay.style.display === "flex") {
    closeCardModal();
  }
});
