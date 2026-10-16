"use client";

import { useState } from "react";

export default function Home() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const [filter, setFilter] = useState("all");

  // Add Todo
const addTodo = async () => {
  if (todo.trim() === "") {
    return;
  }

  try {
    const response = await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: todo.trim(),
      }),
    });

    const data = await response.json();

    console.log(data);

    if (!response.ok) {
      return;
    }

    setTodos([...todos, data.todo]);

    setTodo("");
  } catch (error) {
    console.error("Failed to add todo:", error);
  }
};

  // Delete Todo
  const deleteTodo = (id) => {
    const newTodos = todos.filter(
      (todo) => todo.id !== id
    );

    setTodos(newTodos);
  };

  // Complete / Incomplete
  const toggleTodo = (id) => {
    const newTodos = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }

      return todo;
    });

    setTodos(newTodos);
  };

  // Start Editing
  const startEdit = (id, title) => {
    setEditId(id);
    setEditText(title);
  };

  // Save Edit
  const saveEdit = () => {
    if (editText.trim() === "") {
      return;
    }

    const newTodos = todos.map((todo) => {
      if (todo.id === editId) {
        return {
          ...todo,
          title: editText.trim(),
        };
      }

      return todo;
    });

    setTodos(newTodos);

    setEditId(null);
    setEditText("");
  };

  // Filter Todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;
  });

  // Todo Counts
  const totalTodos = todos.length;

  const activeTodos = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completedTodos = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <main>
      <h1>My Todo App</h1>

      {/* Add Todo */}
      <div className="todo-input">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTodo();
            }
          }}
        />

        <button
          className="add-btn"
          onClick={addTodo}
        >
          Add
        </button>
      </div>

      {/* Filters */}
      <div className="filters">
        <button
          className={
            filter === "all"
              ? "filter-active"
              : ""
          }
          onClick={() => setFilter("all")}
        >
          All ({totalTodos})
        </button>

        <button
          className={
            filter === "active"
              ? "filter-active"
              : ""
          }
          onClick={() => setFilter("active")}
        >
          Active ({activeTodos})
        </button>

        <button
          className={
            filter === "completed"
              ? "filter-active"
              : ""
          }
          onClick={() => setFilter("completed")}
        >
          Completed ({completedTodos})
        </button>
      </div>

      {/* Todo List */}
      <div>
        {filteredTodos.map((todo) => (
          <div
            className="todo-item"
            key={todo._id}
          >
            {editId === todo.id ? (
              // Edit Mode
              <div className="todo-edit">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) =>
                    setEditText(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      saveEdit();
                    }
                  }}
                />

                <button
                  className="save-btn"
                  onClick={saveEdit}
                >
                  Save
                </button>
              </div>
            ) : (
              // Normal Mode
              <>
                <div className="todo-left">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() =>
                      toggleTodo(todo.id)
                    }
                  />

                  <span
                    className={`todo-title ${
                      todo.completed
                        ? "completed"
                        : ""
                    }`}
                  >
                    {todo.title}
                  </span>
                </div>

                <div className="todo-actions">
                  <button
                    className="edit-btn"
                    onClick={() =>
                      startEdit(
                        todo.id,
                        todo.title
                      )
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteTodo(todo.id)
                    }
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTodos.length === 0 && (
        <p className="empty-message">
          {filter === "all" &&
            "No todos yet."}

          {filter === "active" &&
            "No active todos."}

          {filter === "completed" &&
            "No completed todos."}
        </p>
      )}
    </main>
  );
}