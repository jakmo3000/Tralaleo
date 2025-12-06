function exportBoardsToCSV() {
  if (!boards || boards.length === 0) {
    alert("No boards to export.");
    return;
  }

  // Prepare CSV rows
  const rows = [];
  // Header row
  rows.push([
    "boardId",
    "boardName",
    "columnId",
    "columnTitle",
    "cardId",
    "cardTitle",
    "cardDescription"
  ]);

  boards.forEach(board => {
    board.columns.forEach(column => {
      if (column.cards.length === 0) {
        // Add row with empty card
        rows.push([board.id, board.name, column.id, column.title, "", "", ""]);
      } else {
        column.cards.forEach(card => {
          rows.push([
            board.id,
            board.name,
            column.id,
            column.title,
            card.id,
            card.title,
            card.description
          ]);
        });
      }
    });
  });

  // Convert array to CSV string
  const csvContent = rows.map(r => r.map(field => `"${String(field).replace(/"/g, '""')}"`).join(",")).join("\r\n");

  // Create blob and download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `mini_trello_boards_${Date.now()}.csv`);
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
