import { useState } from "react";
import Board from "./Board";
import Controls from "./Controls";
import { puzzles, toGrid, findConflicts, isSolved } from "./sudoku";

function App() {
  const [level, setLevel] = useState(0);
  const [grid, setGrid] = useState(toGrid(puzzles[0]));

  const fixed = toGrid(puzzles[level]).map((n) => n !== 0);
  const wrong = findConflicts(grid);

  function handleChange(index, text) {
    if (fixed[index]) return;
    if (text !== "" && !/^[1-9]$/.test(text)) return;
    const newGrid = [...grid];
    newGrid[index] = text === "" ? 0 : Number(text);
    setGrid(newGrid);
  }

  function reset() {
    setGrid(toGrid(puzzles[level]));
  }

  function newGame() {
    const next = (level + 1) % puzzles.length;
    setLevel(next);
    setGrid(toGrid(puzzles[next]));
  }

  return (
    <div className="app">
      <h1>Sudoku</h1>
      <p>Grid {level + 1} of {puzzles.length}</p>
      <Board grid={grid} fixed={fixed} wrong={wrong} onChange={handleChange} />
      <Controls onReset={reset} onNew={newGame} />
      {isSolved(grid) && <p className="win">You solved it. Well done!</p>}
      {wrong.length > 0 && <p className="error">Some numbers are repeated (in red).</p>}
    </div>
  );
}

export default App;
