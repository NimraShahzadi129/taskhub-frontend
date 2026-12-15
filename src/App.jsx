import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'https://moses-trains-versions-introduce.trycloudflare.com'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadTasks = async () => {
    try {
      const response = await fetch(`${API_URL}/api/tasks`)
      if (!response.ok) throw new Error('Could not load tasks')
      setTasks(await response.json())
      setError('')
    } catch {
      setError('Backend connection failed.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const addTask = async (e) => {
    e.preventDefault()
    if (!title.trim()) return

    try {
      const response = await fetch(`${API_URL}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      })
      if (!response.ok) throw new Error()
      setTitle('')
      loadTasks()
    } catch {
      setError('Could not add task.')
    }
  }

  const toggleTask = async (task) => {
    await fetch(`${API_URL}/api/tasks/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !task.completed })
    })
    loadTasks()
  }

  const deleteTask = async (id) => {
    await fetch(`${API_URL}/api/tasks/${id}`, {
      method: 'DELETE'
    })
    loadTasks()
  }

  return (
    <main className="container">
      <h1>TaskHub</h1>
      <p>Manage your daily tasks simply.</p>

      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a new task"
        />
        <button type="submit">Add Task</button>
      </form>

      <h2>My Tasks ({tasks.length})</h2>

      {loading && <p>Loading tasks...</p>}
      {error && <p>{error}</p>}

      {!loading && tasks.length === 0 && <p>No tasks yet. Add your first task!</p>}

      {tasks.map(task => (
        <div className="task" key={task.id}>
          <span
            onClick={() => toggleTask(task)}
            className={task.completed ? 'completed' : ''}
          >
            {task.title}
          </span>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      ))}

      <p>Backend Instance: {loading ? 'Connecting...' : error ? 'Disconnected' : 'Connected'}</p>
    </main>
  )
}

export default App
