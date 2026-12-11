function Controls({ onReset, onNew }) {
  return (
    <div className="controls">
      <button onClick={onReset}>Reset</button>
      <button onClick={onNew}>New game</button>
    </div>
  );
}

export default Controls;
