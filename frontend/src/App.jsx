import React from 'react'
import TaskBoard from './components/TaskBoard'

export default function App(){
  return (
    <div className="app-root">
      <header>
        <h1>Smart Issue Tracker</h1>
      </header>
      <main>
        <TaskBoard />
      </main>
    </div>
  )
}