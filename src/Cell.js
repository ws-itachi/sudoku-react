function Cell({ value, fixed, wrong, index, onChange }) {
  const row = Math.floor(index / 9);
  const col = index % 9;

  let className = "cell";
  if (fixed) className += " fixed";
  if (wrong) className += " wrong";
  if (col % 3 === 0) className += " left";
  if (row % 3 === 0) className += " top";
  if (col === 8) className += " right";
  if (row === 8) className += " bottom";

  return (
    <input
      className={className}
      value={value === 0 ? "" : value}
      readOnly={fixed}
      maxLength={1}
      onChange={(e) => onChange(index, e.target.value)}
    />
  );
}

export default Cell;
