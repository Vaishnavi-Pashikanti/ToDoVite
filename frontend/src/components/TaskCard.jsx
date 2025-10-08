import React from 'react'

export default function TaskCard({ task, onDelete, onStatusChange }){
  return (
    <div className="task-card">
      <div className="task-card-header">
        <strong>{task.title}</strong>
        <div className="task-actions">
          <select value={task.status} onChange={e => onStatusChange(e.target.value)}>
            <option>Todo</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <button onClick={() => onDelete(task._id)}>Delete</button>
        </div>
      </div>
      <p className="task-desc">{task.description}</p>
    </div>
  )
}