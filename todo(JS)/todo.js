let todos = [];
let clickTimer = null;

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const taskCounter = document.getElementById("task-counter");
const clearAllButton = document.getElementById("clear-all");
const todoList = document.querySelector("#todo-list");

const saveTodos = () => {
  localStorage.setItem("tasks", JSON.stringify(todos));
  console.log("Tasks saved to localStorage");
};

const loadTodos = () => {
  const savedTasks = localStorage.getItem("tasks");
  if (!savedTasks) {
    todos = [];
    return;
  }

  try {
    const parsed = JSON.parse(savedTasks);
    todos = Array.isArray(parsed) ? parsed : [];
  } catch {
    todos = [];
  }
};

const updateCounter = () => {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  taskCounter.textContent = `Total: ${total} | Completed: ${completed}`;
};

const applyCompletedClass = (element, isCompleted) => {
  if (isCompleted) {
    element.classList.add("completed");
  } else {
    element.classList.remove("completed");
  }
};

const renderTodos = () => {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const listItem = document.createElement("li");
    listItem.className = "todo-item";
    listItem.dataset.id = String(todo.id);

    const taskText = document.createElement("button");
    taskText.type = "button";
    taskText.className = "todo-text";
    taskText.textContent = todo.text;
    applyCompletedClass(taskText, todo.completed);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";

    listItem.appendChild(taskText);
    listItem.appendChild(deleteButton);
    todoList.appendChild(listItem);
  });

  updateCounter();
};

const addTodo = (text) => {
  const value = text.trim();
  if (!value) return;

  todos.push({
    id: Date.now(),
    text: value,
    completed: false,
  });

  saveTodos();
  renderTodos();
};

const deleteTodo = (id) => {
  todos = todos.filter((todo) => String(todo.id) !== String(id));
  saveTodos();
  renderTodos();
};

const setTodoCompletedState = (id, isCompleted) => {
  todos = todos.map((todo) =>
    String(todo.id) === String(id) ? { ...todo, completed: isCompleted } : todo
  );
  saveTodos();
  updateCounter();
};

const editTodo = (id) => {
  const todo = todos.find((task) => String(task.id) === String(id));
  if (!todo) return;

  const updatedText = prompt("Edit task:", todo.text);
  if (updatedText === null) return;

  const value = updatedText.trim();
  if (!value) return;

  todo.text = value;
  saveTodos();
  renderTodos();
};

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = "";
});

todoList.addEventListener("click", (event) => {
  const item = event.target.closest(".todo-item");
  if (!item) return;

  const todoId = item.dataset.id;
  if (!todoId) return;

  if (event.target.classList.contains("delete-btn")) {
    deleteTodo(todoId);
    return;
  }

  const textButton = event.target.closest(".todo-text");
  if (!textButton) return;

  if (clickTimer) {
    clearTimeout(clickTimer);
  }

  clickTimer = setTimeout(() => {
    if (textButton.classList.contains("completed")) {
      textButton.classList.remove("completed");
    } else {
      textButton.classList.add("completed");
    }
    setTodoCompletedState(todoId, textButton.classList.contains("completed"));
    clickTimer = null;
  }, 350);
});

todoList.addEventListener("dblclick", (event) => {
  const textButton = event.target.closest(".todo-text");
  if (!textButton) return;

  if (clickTimer) {
    clearTimeout(clickTimer);
    clickTimer = null;
  }

  const item = textButton.closest(".todo-item");
  if (!item || !item.dataset.id) return;
  editTodo(item.dataset.id);
});

clearAllButton.addEventListener("click", () => {
  if (!todos.length) return;

  if (confirm("Are you sure you want to clear all tasks?")) {
    todos = [];
    localStorage.removeItem("tasks");
    renderTodos();
    console.log("All tasks cleared");
  }
});

loadTodos();
renderTodos();
console.log("Todo app ready");
