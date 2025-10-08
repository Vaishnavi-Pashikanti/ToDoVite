import React, { useState } from 'react'

export default function AddTaskForm({ onAdd }){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('Todo')

  async function submit(e){
    e.preventDefault()
    if(!title.trim()) return alert('Please add a title')
    await onAdd({ title, description, status })
    setTitle('')
    setDescription('')
    setStatus('Todo')
  }

  return (
    <form className="add-task" onSubmit={submit}>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title" />
      <input value={description} onChange={e=>setDescription(e.target.value)} placeholder="Short description" />
      <select value={status} onChange={e=>setStatus(e.target.value)}>
        <option>Todo</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
  )
}