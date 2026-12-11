export const puzzles = [
  "530070000600195000098000060800060003400803001700020006060000280000419005000080079",
  "003020600900305001001806400008102900700000008006708200002609500800203009005010300",
  "200080300060070084030500209000105408000000000402706000301007040720040060004010003",
];

export function toGrid(text) {
  return text.split("").map(Number);
}

export function findConflicts(grid) {
  const bad = [];
  for (let i = 0; i < 81; i++) {
    if (grid[i] === 0) continue;
    const row = Math.floor(i / 9);
    const col = i % 9;
    for (let j = 0; j < 81; j++) {
      if (j === i) continue;
      const row2 = Math.floor(j / 9);
      const col2 = j % 9;
      const sameBox = Math.floor(row / 3) === Math.floor(row2 / 3) && Math.floor(col / 3) === Math.floor(col2 / 3);
      if (grid[j] === grid[i] && (row === row2 || col === col2 || sameBox)) {
        bad.push(i);
        break;
      }
    }
  }
  return bad;
}

export function isSolved(grid) {
  return grid.every((n) => n !== 0) && findConflicts(grid).length === 0;
}
