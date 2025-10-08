import { useState } from "react";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  function handleAddTask(e) {
    e.preventDefault();
    const newText = input.trim();
    if (newText === "") return;
    const newTask = {
      id: Date.now(),
      text: newText,
      done: false,
    };
    setTasks([newTask, ...tasks]);
    setInput("");
  }
  function toggleTask(id) {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    setTasks(updated);
  }
  function deleteTask(id) {
    const remaining = tasks.filter((task) => task.id !== id);
    setTasks(remaining);
  }
  function clearCompletedTasks(id) {
    const activeTasks = tasks.filter((task) => !task.done);
    setTasks(activeTasks);
  }
  let visibleTasks = tasks;
  if (filter === "active") {
    visibleTasks = tasks.filter((task) => !task.done);
  } else if (filter === "completed") {
    visibleTasks = tasks.filter((task) => task.done);
  }
  const completedCount = tasks.filter((t) => t.done).length;
  return (
    <div className={theme === "ligt" ? "app" : ""}>
      <div className="card">
        <h1 className="card-title">To-Do List</h1>
        <form className="add-row" onSubmit={handleAddTask}>
          <input
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="add-btn">
            Add
          </button>
        </form>
        <div className="tabs">
          <button
            className={filter === "all" ? "tab active" : "tab"}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "active" ? "tab active" : "tab"}
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            className={filter === "completed" ? "tab active" : "tab"}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
        <ul className="list">
          {visibleTasks.length === 0 && (
            <li className="empty">No tasks yet. Add one above!</li>
          )}
          {visibleTasks.map((task) => (
            <li key={task.id} className={task.done ? "item done" : "item"}>
              <label className="left">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span className="text">{task.text}</span>
              </label>
              <button className="delete" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
        <div className="footer">
          <div className="status">
            {completedCount} of {tasks.length} tasks completed
          </div>
          <button
            className="clear-link"
            onClick={clearCompletedTasks}
            disabled={completedCount === 0}
          >
            Clear completed
          </button>
        </div>
      </div>
    </div>
  );
}
export default App;
