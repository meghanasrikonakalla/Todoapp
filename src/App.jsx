import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = window.localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [search, setSearch] = useState('')

  useEffect(() => {
    window.localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function addTodo(title) {
    const newTodo = { id: Date.now(), title }
    setTodos((prev) => [...prev, newTodo])
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="todo-app">
      <Navbar title="My Todo App" />

      <TodoForm onAdd={addTodo} />

      <div className="search-box">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <TodoList todos={filteredTodos} onDelete={deleteTodo} />
    </div>
  )
}

export default App
