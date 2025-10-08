import React, { useEffect, useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import TaskCard from './TaskCard'
import AddTaskForm from './AddTaskForm'
import { fetchTasks, updateTask, createTask, deleteTask } from '../api'
import '../App.css';
import './TaskBoard.css';

const STATUSES = ['Todo', 'In Progress', 'Done']

export default function TaskBoard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    setLoading(true)
    const data = await fetchTasks()
    setTasks(data)
    setLoading(false)
  }

  function tasksByStatus(status) {
    return tasks.filter((t) => t.status === status)
  }

  async function onDragEnd(result) {
    const { destination, source, draggableId } = result
    if (!destination) return
    const destStatus = destination.droppableId
    const task = tasks.find((t) => t._id === draggableId)
    if (!task) return
    if (task.status === destStatus) return

    // Optimistic update
    const updated = { ...task, status: destStatus }
    setTasks((prev) => prev.map((p) => (p._id === task._id ? updated : p)))

    try {
      await updateTask(task._id, { status: destStatus })
    } catch (err) {
      console.error(err)
      await load()
    }
  }

  async function handleAdd(newTask) {
    const created = await createTask(newTask)
    setTasks((prev) => [created, ...prev])
  }

  async function handleDelete(id) {
    await deleteTask(id)
    setTasks((prev) => prev.filter((t) => t._id !== id))
  }

  return (
    <div className="board-root">
      <div className="board-top">
        <AddTaskForm onAdd={handleAdd} />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <div
            className="board-container"
            style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'space-between',
              padding: '1.5rem',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
            }}
          >
            {STATUSES.map((status) => (
              <Droppable key={status} droppableId={status}>
                {(provided) => (
                  <div
                    className="board-column"
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    <h3 className="column-title">
                      {status} ({tasksByStatus(status).length})
                    </h3>

                    {tasksByStatus(status).map((task, index) => (
                      <Draggable key={task._id} draggableId={task._id} index={index}>
                        {(prov) => (
                          <div
                            ref={prov.innerRef}
                            {...prov.draggableProps}
                            {...prov.dragHandleProps}
                          >
                            <TaskCard
                              task={task}
                              onDelete={handleDelete}
                              onStatusChange={async (s) => {
                                await updateTask(task._id, { status: s })
                                load()
                              }}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}

                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            ))}
          </div>
        </DragDropContext>
      )}
    </div>
  )
}
