
// ======================================================================
// UNIQUE NAME HANDLING
// ======================================================================

function getUniqueBoardName(baseName) {
  let name = baseName;
  let counter = 1;

  while (boards.some(b => b.name === name)) {
    name = `${baseName} ${counter}`;
    counter++;
  }

  return name;
}

// Ensure columns and cards get fresh IDs
function rebuildBoardIds(board) {
  board.id = createId("board");

  board.columns.forEach(col => {
    col.id = createId("col");
    col.cards.forEach(card => {
      card.id = createId("card");
    });
  });

  return board;
}

// ======================================================================
// EXPORT — SINGLE BOARD (JSON)
// ======================================================================

function exportBoardJSON() {
  const board = getCurrentBoard();
  if (!board) return;

  const json = JSON.stringify(board, null, 2);
  downloadFile(`${board.name}.json`, json, "application/json");
}

// ======================================================================
// EXPORT — ALL BOARDS (JSON)
// ======================================================================

function exportAllBoardsJSON() {
  const json = JSON.stringify({ boards, currentBoardId }, null, 2);
  downloadFile(`all_boards.json`, json, "application/json");
}

// ======================================================================
// IMPORT — JSON (Single or Full)
// ======================================================================

function importJSON(jsonText) {
  const data = JSON.parse(jsonText);

  // FULL BACKUP IMPORT (all boards)
  if (data.boards && Array.isArray(data.boards)) {
    data.boards.forEach(b => {
      const cloned = rebuildBoardIds(b);
      cloned.name = getUniqueBoardName(cloned.name);
      boards.push(cloned);
    });

    if (boards.length) currentBoardId = boards[0].id;
  } 
  // SINGLE BOARD IMPORT
  else if (data.columns) {
    const newBoard = rebuildBoardIds(data);
    newBoard.name = getUniqueBoardName(newBoard.name);

    boards.push(newBoard);
    currentBoardId = newBoard.id;
  }

  saveBoards();
  renderBoardSelect();
  renderCurrentBoard();
}

// ======================================================================
// EXPORT — CSV (Readable Spreadsheet Layout)
// ======================================================================

function exportBoardCSV() {
  const board = getCurrentBoard();
  if (!board) return;

  const cols = board.columns;
  const header = [board.name, ...cols.map(col => col.title)];
  const maxCards = Math.max(...cols.map(c => c.cards.length));
  const rows = [header];

  for (let i = 0; i < maxCards; i++) {
    const row = [""]; // empty first cell under board name
    for (const col of cols) {
      const card = col.cards[i];
      if (!card) row.push("");
      else {
        const desc = card.description ? `: ${card.description}` : "";
        row.push(`${card.title}${desc}`);
      }
    }
    rows.push(row);
  }

  const csv = rows
    .map(r => r.map(v => `"${v.replace(/"/g, '""')}"`).join(","))
    .join("\n");

  downloadFile(`${board.name}.csv`, csv, "text/csv");
}

// ======================================================================
// IMPORT — CSV
// ======================================================================

function importCSV(csvText) {
  const lines = csvText
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l.length > 0);

  if (lines.length === 0) return;

  function parseCSVLine(line) {
    const cells = [];
    let cur = "";
    let inQuotes = false;

    for (let c of line) {
      if (c === '"' && inQuotes) { inQuotes = false; continue; }
      if (c === '"' && !inQuotes) { inQuotes = true; continue; }
      if (c === ',' && !inQuotes) { cells.push(cur); cur = ""; continue; }
      cur += c;
    }
    cells.push(cur);
    return cells;
  }

  const header = parseCSVLine(lines[0]);
  const boardName = getUniqueBoardName(header[0]);
  const columnTitles = header.slice(1);

  const newBoard = {
    id: createId("board"),
    name: boardName,
    columns: columnTitles.map(t => ({ id: createId("col"), title: t, cards: [] }))
  };

  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]).slice(1);

    row.forEach((cell, colIndex) => {
      if (!cell.trim()) return;

      const [title, ...rest] = cell.split(":");
      const description = rest.join(":").trim();

      newBoard.columns[colIndex].cards.push({
        id: createId("card"),
        title: title.trim(),
        description
      });
    });
  }

  boards.push(newBoard);
  currentBoardId = newBoard.id;

  saveBoards();
  renderBoardSelect();
  renderCurrentBoard();
}

// ======================================================================
// FILE IMPORT HANDLER
// ======================================================================

function handleImportFile(file) {
  const reader = new FileReader();

  reader.onload = e => {
    const text = e.target.result;

    if (file.name.endsWith(".json")) importJSON(text);
    else if (file.name.endsWith(".csv")) importCSV(text);
  };

  reader.readAsText(file);
}

// ======================================================================
// DOWNLOAD HELPER
// ======================================================================

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType || 'text/plain' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  URL.revokeObjectURL(url);
}

// ======================================================================
// BUTTON EVENTS
// ======================================================================

document.getElementById("exportBoardJSON").onclick = exportBoardJSON;
document.getElementById("exportBoardCSV").onclick = exportBoardCSV;
document.getElementById("exportAllBoardsJSON").onclick = exportAllBoardsJSON;

const importInput = document.getElementById("importFile");
document.getElementById("importBtn").onclick = () => importInput.click();
importInput.onchange = e => handleImportFile(e.target.files[0]);
