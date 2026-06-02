import React, { useState } from 'react'

export default function TodoForm({ onAdd }) {
  const [value, setValue] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue('')
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add new task"
      />
      <button type="submit">Add</button>
    </form>
  )
}
