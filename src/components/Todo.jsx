import React, { useEffect, useState } from "react";
import "../components/Todo.css";
export default function Todo() {
  const [todos, setTOdos] = useState([]);
  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("todo_list");
    if (saved) setTOdos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todo_list", JSON.stringify(todos));
  }, [todos]);

  function addTask(e) {
    e.preventDefault();
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTOdos([newTask, ...todos]);
    setTask("");
  }

  function deleteTask(id) {
    setTOdos(todos.filter((t) => t.id !== id));
  }

  function toggleComplete(id) {
    setTOdos(
      todos.map((t) => {
        t.id === id ? { ...t, completed: !t.completed } : t;
      })
    );
  }

  function startEdit(task) {
    setEditId(task.id);
    setEditText(task.text);
  }

  function saveEdit(e) {
    e.preventDefault();
    if (!editText.trim()) return;
    setTOdos(
      todos.map((t) => (t.id === editId ? { ...t, text: editText } : t))
    );
    setEditId(null);
    setEditText("");
  }

  function cancelEdit() {
    setEditId(null);
    setEditText("");
  }

  function sortTasks(list) {
    if (sortBy === "alpha") {
      return list.sort((a, b) => a.text.localeCompare(b.text));
    }
    if (sortBy === "completed") {
      return [...list].sort(
        (a, b) => Number(b.completed) - Number(a.completed)
      );
    }

    return [...list].sort((a, b) => b.id - a.id);
  }

  const filtered = todos.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  const finalList = sortTasks(filtered);

  return (
    <>
      <div className="todo-container">
        <div className="todo-box">
          <div className="logo">
            <h2>Todo App</h2>
          </div>

          <form onSubmit={addTask} className="todo-form">
            <input
              type="text"
              placeholder="Add a new task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button type="submit">Add</button>
          </form>

          <div className="todo-controls">
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="alpha">Alphabetical</option>
              <option value="completed">Completed first</option>
            </select>
          </div>

          {finalList.length === 0 ? (
            <p className="empty">No tasks found...</p>
          ) : (
            <ul className="todo-list">
              {finalList.map((t) => (
                <li key={t.id} className={t.completed ? "completed" : ""}>
                  <div className="todo-left">
                    <span>{t.text}</span>
                  </div>
                  <div className="todo-actions">
                    <button onClick={() => startEdit(t)}>Edit</button>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(t.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {editId && (
            <div className="edit-modal">
              <form onSubmit={saveEdit} className="edit-box">
                <h3>Edit Task</h3>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <div className="edit-buttons">
                  <button className="cancel-btn" type="button" onClick={cancelEdit}>
                    Cancel
                  </button>
                  <button type="submit" className="save">
                    Save
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
