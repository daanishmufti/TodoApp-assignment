import { useEffect, useRef, useState } from "react";
import "./App.css";
import TodoCounter from "./components/TodoCounter";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const STORAGE_KEY = "react-tasks";

function App() {
  const [todos, setTodos] = useState([]);
  const hasLoaded = useRef(false);

  useEffect(() => {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    if (savedTodos) {
      try {
        const parsedTodos = JSON.parse(savedTodos);
        if (Array.isArray(parsedTodos)) {
          setTodos(parsedTodos);
        }
      } catch {
        setTodos([]);
      }
    }
    hasLoaded.current = true;
  }, []);

  useEffect(() => {
    if (!hasLoaded.current) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    console.log("React todos saved:", todos.length);
  }, [todos]);

  const addTodo = (text) => {
    const value = text.trim();
    if (!value) return;

    setTodos((currentTodos) => [
      ...currentTodos,
      {
        id: Date.now(),
        text: value,
        completed: false,
      },
    ]);
  };

  const toggleTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, currentText) => {
    const updatedText = prompt("Edit task:", currentText);
    if (updatedText === null) return;

    const value = updatedText.trim();
    if (!value) return;

    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, text: value } : todo
      )
    );
  };

  const clearAllTodos = () => {
    if (!todos.length) return;
    if (!window.confirm("Are you sure you want to clear all tasks?")) return;

    setTodos([]);
    localStorage.removeItem(STORAGE_KEY);
    console.log("All React tasks cleared");
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <main className="todo-app">
      <h1>React Todo App</h1>
      <TodoForm onAdd={addTodo} />
      <TodoCounter total={todos.length} completed={completedCount} />
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
      <button className="clear-btn" type="button" onClick={clearAllTodos}>
        Clear All
      </button>
    </main>
  );
}

export default App;
