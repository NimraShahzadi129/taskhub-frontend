
import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  const addTask = (e) => {
    e.preventDefault();

    if (!taskInput.trim()) return;

    const newTask = {
      id: Date.now(),
      title: taskInput,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app">
      <header>
        <h1>TaskHub</h1>
        <p>Manage your daily tasks simply.</p>
      </header>

      <main>
        <form onSubmit={addTask}>
          <input
            type="text"
            placeholder="Enter a new task..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>

        <h2>My Tasks ({tasks.length})</h2>

        {tasks.length === 0 && <p>No tasks yet. Add your first task!</p>}

        {tasks.map((task) => (
          <div className="task" key={task.id}>
            <span className={task.completed ? "completed" : ""}>
              {task.title}
            </span>

            <div>
              <button onClick={() => toggleTask(task.id)}>
                {task.completed ? "Undo" : "Done"}
              </button>

              <button onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </main>

      <footer>
        Backend Instance: Waiting for API connection
      </footer>
    </div>
  );
}

export default App;
