import { useState, useEffect } from 'react'
import axios from 'axios'

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000'

function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')

  const fetchTodos = async () => {
    const res = await axios.get(`${API}/api/todos`)
    setTodos(res.data)
  }

  const addTodo = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    await axios.post(`${API}/api/todos`, { text })
    setText('')
    fetchTodos()
  }

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/api/todos/${id}`)
    fetchTodos()
  }

  useEffect(() => { fetchTodos() }, [])

  return (
    <div style={{ maxWidth: 500, margin: '60px auto', fontFamily: 'sans-serif' }}>
      <h2>MERN POC — Todo App</h2>
      <form onSubmit={addTodo} style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a todo..."
          style={{ flex: 1, padding: '8px 12px', fontSize: 14 }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Add</button>
      </form>
      {todos.map(todo => (
        <div key={todo._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}>
          <span>{todo.text}</span>
          <button onClick={() => deleteTodo(todo._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>✕</button>
        </div>
      ))}
    </div>
  )
}

export default App