import React from 'react'

export default function Navbar({ title }) {
  return (
    <header style={{ marginBottom: 16 }}>
      <h1 style={{ margin: 0, fontSize: '1.75rem' }}>{title}</h1>
    </header>
  )
}
