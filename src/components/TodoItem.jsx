import { useState } from "react";

function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);

  const startEditing = () => {
    setDraftTitle(todo.title);
    setIsEditing(true);
  };

  const saveEdit = () => {
    const trimmedTitle = draftTitle.trim();

    if (trimmedTitle && trimmedTitle !== todo.title) {
      onEdit(todo.id, trimmedTitle);
    }

    setIsEditing(false);
  };

  const handleEditKeyDown = (event) => {
    if (event.key === "Enter") {
      saveEdit();
    }

    if (event.key === "Escape") {
      setDraftTitle(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <li
      className={`todo-item ${
        todo.completed ? "todo-item--completed" : ""
      }`}
    >
      <label className="todo-item__checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        <span className="todo-item__checkmark"></span>
      </label>

      {isEditing ? (
        <input
          type="text"
          className="todo-item__edit-input"
          value={draftTitle}
          autoFocus
          onChange={(event) =>
            setDraftTitle(event.target.value)
          }
          onBlur={saveEdit}
          onKeyDown={handleEditKeyDown}
        />
      ) : (
        <span
          className="todo-item__title"
          onDoubleClick={startEditing}
        >
          {todo.title}
        </span>
      )}

      <div className="todo-item__actions">
        {!isEditing && (
          <button
            className="icon-btn icon-btn--edit"
            onClick={startEditing}
          >
            Edit
          </button>
        )}

        <button
          className="icon-btn icon-btn--delete"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;