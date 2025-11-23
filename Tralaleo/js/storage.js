const STORAGE_KEY = 'mini_trello_kanban_boards_v1';

function loadBoards() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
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
          { id: 'col_doing', title: 'Doing', cards: [] },
          { id: 'col_done', title: 'Done', cards: [] }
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
  } catch (err) {
    console.error('Failed to parse', err);
    boards = [];
    currentBoardId = null;
  }
}

function saveBoards() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ boards, currentBoardId })
  );
}