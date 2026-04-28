import { useState } from "react";

function TodoForm({ onAdd }) {
  const [inputText, setInputText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onAdd(inputText);
    setInputText("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a task..."
        value={inputText}
        onChange={(event) => setInputText(event.target.value)}
        required
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TodoForm;
