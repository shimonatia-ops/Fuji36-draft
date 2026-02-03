import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import './App.css'

type Timeframe = 'week' | 'month' | 'later'

type CareTask = {
  id: number
  title: string
  description?: string
  timeframe: Timeframe
  done: boolean
  assignedBy?: string
  dueDate?: string
}

const initialPatientTasks: CareTask[] = [
  {
    id: 1,
    title: 'Daily mobility routine',
    description: '10 minutes of guided stretching exercises',
    timeframe: 'week',
    done: false,
    assignedBy: 'Dr. Smith',
    dueDate: '2024-01-15',
  },
  {
    id: 2,
    title: 'Progress check‑in',
    description: 'Video session with your therapist',
    timeframe: 'month',
    done: false,
    assignedBy: 'Dr. Smith',
  },
  {
    id: 3,
    title: 'Long‑term strength plan',
    description: 'Build up to 3x/week strength sessions',
    timeframe: 'later',
    done: false,
    assignedBy: 'Dr. Smith',
  },
  {
    id: 4,
    title: 'Morning breathing exercises',
    description: '5 minutes of deep breathing',
    timeframe: 'week',
    done: true,
    assignedBy: 'Dr. Smith',
  },
]

export default function PatientCareBoardPage() {
  const { isAuthenticated, role } = useAuth()
  const navigate = useNavigate()
  const [tasks, setTasks] = useState<CareTask[]>(initialPatientTasks)

  if (!isAuthenticated || role !== 'patient') {
    return <Navigate to="/login" replace />
  }

  const toggleDone = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const columns: { key: Timeframe; title: string; description: string }[] = [
    { key: 'week', title: 'This week', description: 'Your current tasks and exercises.' },
    { key: 'month', title: 'This month', description: 'Upcoming milestones and sessions.' },
    { key: 'later', title: 'Later', description: 'Long‑term goals and follow‑ups.' },
  ]

  const getProgressStats = () => {
    const total = tasks.length
    const completed = tasks.filter((t) => t.done).length
    return { total, completed, percentage: total > 0 ? Math.round((completed / total) * 100) : 0 }
  }

  const stats = getProgressStats()

  return (
    <div className="section board-page">
      <div className="board-page-header">
        <div>
          <h1>Your care plan</h1>
          <p className="section-intro">
            Track your exercises and milestones across weeks and months. Check off tasks as you
            complete them to monitor your progress.
          </p>
        </div>
        <div className="board-stats">
          <div className="board-stat-card">
            <div className="board-stat-number">{stats.completed}/{stats.total}</div>
            <div className="board-stat-label">Tasks completed</div>
          </div>
          <div className="board-stat-card">
            <div className="board-stat-number">{stats.percentage}%</div>
            <div className="board-stat-label">Progress</div>
          </div>
        </div>
      </div>

      <div className="board-columns">
        {columns.map((col) => {
          const columnTasks = tasks.filter((t) => t.timeframe === col.key)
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
                      className={`board-card ${task.done ? 'board-card-done' : ''} board-card-clickable`}
                      onClick={() => navigate(`/exercise/${task.id}`)}
                    >
                      <div className="board-card-main">
                        <label
                          className="board-card-checkbox"
                          onClick={(e) => e.stopPropagation()}
                        >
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
                        {task.assignedBy && (
                          <div className="board-card-meta">
                            <span>Assigned by: {task.assignedBy}</span>
                          </div>
                        )}
                        {task.dueDate && (
                          <div className="board-card-meta">
                            <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                          </div>
                        )}
                        <div className="board-card-link-hint">Click to view details →</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
