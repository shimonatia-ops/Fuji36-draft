import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import './App.css'

type Timeframe = 'week' | 'month' | 'later'

type PatientPlan = {
  id: number
  patientName: string
  patientId: string
  tasks: CareTask[]
}

type CareTask = {
  id: number
  title: string
  description?: string
  timeframe: Timeframe
  done: boolean
  patientId?: string
  createdAt: string
}

const initialPatients: PatientPlan[] = [
  {
    id: 1,
    patientName: 'John Doe',
    patientId: 'P001',
    tasks: [
      {
        id: 1,
        title: 'Daily mobility routine',
        description: '10 minutes of guided stretching',
        timeframe: 'week',
        done: false,
        patientId: 'P001',
        createdAt: '2024-01-10',
      },
      {
        id: 2,
        title: 'Progress check‑in',
        description: 'Video session scheduled',
        timeframe: 'month',
        done: false,
        patientId: 'P001',
        createdAt: '2024-01-10',
      },
    ],
  },
  {
    id: 2,
    patientName: 'Jane Smith',
    patientId: 'P002',
    tasks: [
      {
        id: 3,
        title: 'Strength training program',
        description: '3x/week sessions',
        timeframe: 'week',
        done: true,
        patientId: 'P002',
        createdAt: '2024-01-08',
      },
      {
        id: 4,
        title: 'Long‑term recovery plan',
        description: 'Build up to full mobility',
        timeframe: 'later',
        done: false,
        patientId: 'P002',
        createdAt: '2024-01-08',
      },
    ],
  },
]

export default function TherapistCareBoardPage() {
  const { isAuthenticated, role } = useAuth()
  const [patients, setPatients] = useState<PatientPlan[]>(initialPatients)
  const [selectedPatient, setSelectedPatient] = useState<string | null>(patients[0]?.patientId || null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [timeframe, setTimeframe] = useState<Timeframe>('week')

  if (!isAuthenticated || role !== 'therapist') {
    return <Navigate to="/login" replace />
  }

  const currentPatient = patients.find((p) => p.patientId === selectedPatient)
  const currentTasks = currentPatient?.tasks || []

  const addTask = () => {
    if (!title.trim() || !selectedPatient) return

    const newTask: CareTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim() || undefined,
      timeframe,
      done: false,
      patientId: selectedPatient,
      createdAt: new Date().toISOString().split('T')[0],
    }

    setPatients((prev) =>
      prev.map((p) =>
        p.patientId === selectedPatient
          ? { ...p, tasks: [...p.tasks, newTask] }
          : p
      )
    )

    setTitle('')
    setDescription('')
    setTimeframe('week')
  }

  const toggleDone = (id: number) => {
    setPatients((prev) =>
      prev.map((p) => ({
        ...p,
        tasks: p.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
      }))
    )
  }

  const updateTimeframe = (id: number, tf: Timeframe) => {
    setPatients((prev) =>
      prev.map((p) => ({
        ...p,
        tasks: p.tasks.map((t) => (t.id === id ? { ...t, timeframe: tf } : t)),
      }))
    )
  }

  const deleteTask = (id: number) => {
    setPatients((prev) =>
      prev.map((p) => ({
        ...p,
        tasks: p.tasks.filter((t) => t.id !== id),
      }))
    )
  }

  const columns: { key: Timeframe; title: string; description: string }[] = [
    { key: 'week', title: 'This week', description: 'Short‑term sessions and goals.' },
    { key: 'month', title: 'This month', description: 'Medium‑term progress milestones.' },
    { key: 'later', title: 'Later', description: 'Long‑term goals and follow‑ups.' },
  ]

  return (
    <div className="section board-page">
      <div className="board-page-header">
        <div>
          <h1>Manage patient plans</h1>
          <p className="section-intro">
            Create and organize weekly and monthly plans for your patients. Manage tasks across
            different timeframes, similar to a Trello board for patient care.
          </p>
        </div>
        <div className="board-patient-selector">
          <label>
            <span>Select patient:</span>
            <select
              value={selectedPatient || ''}
              onChange={(e) => setSelectedPatient(e.target.value)}
            >
              {patients.map((p) => (
                <option key={p.patientId} value={p.patientId}>
                  {p.patientName} ({p.patientId})
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {selectedPatient && (
        <>
          <div className="board-add-card">
            <div className="board-add-card-fields">
              <input
                type="text"
                placeholder="Task title (e.g. Morning stretch routine)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <input
                type="text"
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as Timeframe)}
              >
                <option value="week">This week</option>
                <option value="month">This month</option>
                <option value="later">Later</option>
              </select>
              <button className="primary" type="button" onClick={addTask}>
                Add task
              </button>
            </div>
          </div>

          <div className="board-columns">
            {columns.map((col) => {
              const columnTasks = currentTasks.filter((t) => t.timeframe === col.key)
              return (
                <div className="board-column" key={col.key}>
                  <div className="board-column-header">
                    <h2>{col.title}</h2>
                    <p>{col.description}</p>
                    <span className="board-column-count">{columnTasks.length} tasks</span>
                  </div>
                  <div className="board-cards">
                    {columnTasks.length === 0 ? (
                      <div className="board-empty-state">No tasks in this timeframe</div>
                    ) : (
                      columnTasks.map((task) => (
                        <div
                          key={task.id}
                          className={`board-card ${task.done ? 'board-card-done' : ''}`}
                        >
                          <div className="board-card-main">
                            <label className="board-card-checkbox">
                              <input
                                type="checkbox"
                                checked={task.done}
                                onChange={() => toggleDone(task.id)}
                              />
                              <span>{task.title}</span>
                            </label>
                            {task.description && (
                              <p className="board-card-description">{task.description}</p>
                            )}
                            <div className="board-card-meta">
                              <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div className="board-card-footer">
                            <div className="board-card-actions">
                              <span>Move to:</span>
                              <select
                                value={task.timeframe}
                                onChange={(e) =>
                                  updateTimeframe(task.id, e.target.value as Timeframe)
                                }
                              >
                                <option value="week">This week</option>
                                <option value="month">This month</option>
                                <option value="later">Later</option>
                              </select>
                            </div>
                            <button
                              className="board-card-delete"
                              onClick={() => deleteTask(task.id)}
                              aria-label="Delete task"
                            >
                              ×
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
