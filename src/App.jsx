import { useEffect, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";
import TodoStats from "./components/TodoStats";

const STORAGE_KEY = "todo-app-tasks";

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem(STORAGE_KEY);
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("All");

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Add task
  const handleAdd = (title) => {
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };

  // Complete / uncomplete task
  const handleToggle = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // Edit task
  const handleEdit = (id, title) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, title } : todo)),
    );
  };

  // Delete task
  const handleDelete = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  // Delete all completed tasks
  const handleClearCompleted = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  };

  // Filter tasks
  const filteredTodos = todos.filter((todo) => {
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;

    return true;
  });

  // Statistics
  const totalCount = todos.length;

  const completedCount = todos.filter((todo) => todo.completed).length;

  const pendingCount = totalCount - completedCount;

  return (
    <div className="page">
      <div className="todo-card">
        <header className="todo-header">
          <p className="eyebrow">Daily list</p>

          <h1>Todo</h1>

          <p className="tagline">Stay on top of what matters today.</p>
        </header>

        <TodoInput onAdd={handleAdd} />

        <TodoStats
          total={totalCount}
          completed={completedCount}
          pending={pendingCount}
        />

        <TodoFilters currentFilter={filter} onFilterChange={setFilter} />

        <TodoList
          todos={filteredTodos}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />

        {completedCount > 0 && (
          <button
            className="btn btn--ghost btn--clear"
            onClick={handleClearCompleted}
          >
            Clear Completed
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
