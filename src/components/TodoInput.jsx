import { useState } from "react";

function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    onAdd(trimmedText);
    setText("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        className="todo-input__field"
        placeholder="What needs to be done?"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button className="btn btn--primary" onClick={handleAdd}>
        Add Task
      </button>
    </div>
  );
}

export default TodoInput;
