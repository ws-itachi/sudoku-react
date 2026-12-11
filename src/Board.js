import Cell from "./Cell";

function Board({ grid, fixed, wrong, onChange }) {
  return (
    <div className="board">
      {grid.map((value, index) => (
        <Cell
          key={index}
          index={index}
          value={value}
          fixed={fixed[index]}
          wrong={wrong.includes(index)}
          onChange={onChange}
        />
      ))}
    </div>
  );
}

export default Board;
