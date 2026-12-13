
import { useState, useEffect } from "react";
import {
  getHealth,
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from "./api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [backendInstance, setBackendInstance] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    checkBackend();
    loadTasks();
  }, []);

  const checkBackend = async () => {
    try {
      const data = await getHealth();
      setBackendStatus("Connected");
      setBackendInstance(data.hostname || "Backend Connected");
    } catch {
      setBackendStatus("Disconnected");
    }
  };

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch {
      setError("Unable to load tasks. Check backend connection.");
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!taskInput.trim()) return;

    try {
      const newTask = await addTask(taskInput.trim());
      setTasks([newTask, ...tasks]);
      setTaskInput("");
      setError("");
    } catch {
      setError("Unable to add task.");
    }
  };

  const handleToggleTask = async (task) => {
    try {
      const updatedTask = await updateTask(
        task.id,
        !task.completed
      );

      setTasks(
        tasks.map((item) =>
          item.id === task.id ? updatedTask : item
        )
      );
      setError("");
    } catch {
      setError("Unable to update task.");
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((task) => task.id !== id));
      setError("");
    } catch {
      setError("Unable to delete task.");
    }
  };

  return (
    <div className="app">
      <header>
        <h1>TaskHub</h1>
        <p>Manage your daily tasks simply.</p>
      </header>

      <main>
        <form onSubmit={handleAddTask}>
          <input
            type="text"
            placeholder="Enter a new task..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>

        {error && <p>{error}</p>}

        <h2>My Tasks ({tasks.length})</h2>

        {tasks.length === 0 && (
          <p>No tasks yet. Add your first task!</p>
        )}

        {tasks.map((task) => (
          <div className="task" key={task.id}>
            <span className={task.completed ? "completed" : ""}>
              {task.title}
            </span>

            <div>
              <button onClick={() => handleToggleTask(task)}>
                {task.completed ? "Undo" : "Done"}
              </button>

              <button onClick={() => handleDeleteTask(task.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </main>

      <footer>
        Backend Instance: {backendStatus}
        {backendInstance && ` (${backendInstance})`}
      </footer>
    </div>
  );
}

export default App;
