import React from 'react'

export default function TodoList({ todos, onDelete }) {
  if (!todos || todos.length === 0) {
    return <p>No todos found.</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-item">
          <span>{todo.title}</span>
          <button onClick={() => onDelete(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}
