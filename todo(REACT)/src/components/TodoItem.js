import { useRef } from "react";

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const clickTimer = useRef(null);

  const handleToggleClick = () => {
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
    }

    clickTimer.current = setTimeout(() => {
      onToggle(todo.id);
      clickTimer.current = null;
    }, 300);
  };

  const handleEditDoubleClick = () => {
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
    }
    onEdit(todo.id, todo.text);
  };

  return (
    <li className="todo-item">
      <button
        type="button"
        className={`todo-text ${todo.completed ? "completed" : ""}`}
        onClick={handleToggleClick}
        onDoubleClick={handleEditDoubleClick}
      >
        {todo.text}
      </button>
      <button type="button" className="delete-btn" onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
