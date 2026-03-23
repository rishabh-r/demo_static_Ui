import { useState } from 'react'

const INITIAL_TASKS = [
  {
    id: 1, status: 'pending', priority: 'high',
    title: 'Urgent Patient Outreach - Phone Call',
    due: '2026-03-20',
    desc: 'Contact patient within 24 hours to discuss medication adherence and appointment no-shows',
    notes: 'Multiple care gaps detected including 45-day medication gap',
  },
  {
    id: 2, status: 'pending', priority: 'medium',
    title: 'Reschedule Cardiology Appointment',
    due: '2026-03-25',
    desc: 'Schedule follow-up cardiology appointment and address barriers to attendance',
    notes: 'Patient may need transportation assistance',
  },
  {
    id: 3, status: 'pending', priority: 'low',
    title: 'Social Determinants Screening',
    due: '2026-03-30',
    desc: 'Assess financial, transportation, and social barriers affecting care engagement',
    notes: 'Complete during next patient contact',
  },
  {
    id: 4, status: 'inprocess', priority: 'high',
    title: 'Medication Reconciliation',
    due: '2026-03-21',
    desc: 'Review current medications, identify barriers to adherence, discuss pharmacy access',
    notes: 'Lisinopril and Metformin gaps exceed 30 days',
  },
  {
    id: 5, status: 'completed', priority: 'high',
    title: 'Provider Alert - BP Trends',
    completedAt: '2026-03-19 10:30 AM',
    desc: 'Notify PCP of deteriorating BP trends and medication non-adherence via secure message',
    notes: 'Provider needs to adjust treatment plan',
  },
  {
    id: 6, status: 'completed', priority: 'medium',
    title: 'Send Educational Materials',
    completedAt: '2026-03-19 02:15 PM',
    desc: 'Share diabetes and hypertension management resources via patient portal',
    notes: 'Sent via patient portal',
  },
]

function PriorityBadge({ p }) {
  if (p === 'high')   return <span className="badge-high-p">High Priority</span>
  if (p === 'medium') return <span className="badge-medium-p">Medium Priority</span>
  return <span className="badge-low-p">Low Priority</span>
}

export default function TaskQueue() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)

  const move = (id, to) =>
    setTasks(prev => prev.map(t => t.id === id
      ? { ...t, status: to, completedAt: to === 'completed' ? new Date().toLocaleString() : undefined }
      : t))

  const pending   = tasks.filter(t => t.status === 'pending')
  const inprocess = tasks.filter(t => t.status === 'inprocess')
  const completed = tasks.filter(t => t.status === 'completed')

  return (
    <>
      {/* Status summary */}
      <div className="task-status-grid">
        <div className="task-status-card orange">
          <div className="status-title">Pending</div>
          <span className="status-badge orange">{pending.length} Tasks</span>
        </div>
        <div className="task-status-card blue">
          <div className="status-title">In Process</div>
          <span className="status-badge blue">{inprocess.length} Tasks</span>
        </div>
        <div className="task-status-card green">
          <div className="status-title">Completed</div>
          <span className="status-badge green">{completed.length} Tasks</span>
        </div>
      </div>

      {/* Pending */}
      <div className="section-card">
        <div className="task-section-title">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          Pending Tasks
        </div>
        <div className="task-section-sub">Tasks awaiting action</div>
        {pending.map(t => (
          <div className="task-card pending" key={t.id}>
            <div className="task-card-title">{t.title}</div>
            <div className="task-tags">
              <PriorityBadge p={t.priority} />
              <span className="badge-pending">Pending</span>
              <span className="badge-due">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Due: {t.due}
              </span>
            </div>
            <div className="task-desc">{t.desc}</div>
            <div className="task-notes"><strong>Notes: </strong><br/>{t.notes}</div>
            <div className="task-actions">
              <button className="btn-start" onClick={() => move(t.id, 'inprocess')}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                Start Task
              </button>
              <button className="btn-complete" onClick={() => move(t.id, 'completed')}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Mark Complete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* In Process */}
      <div className="section-card">
        <div className="task-section-title">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="#2563eb"/>
          </svg>
          In Process Tasks
        </div>
        <div className="task-section-sub">Tasks currently being worked on</div>
        {inprocess.map(t => (
          <div className="task-card inprocess" key={t.id}>
            <div className="task-card-title">{t.title}</div>
            <div className="task-tags">
              <PriorityBadge p={t.priority} />
              <span className="badge-inprocess">In Process</span>
              <span className="badge-due">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Due: {t.due}
              </span>
            </div>
            <div className="task-desc">{t.desc}</div>
            <div className="task-notes"><strong>Notes: </strong><br/>{t.notes}</div>
            <div className="task-actions">
              <button className="btn-complete" onClick={() => move(t.id, 'completed')}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Mark Complete
              </button>
              <button className="btn-back" onClick={() => move(t.id, 'pending')}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                Back to Pending
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Completed */}
      <div className="section-card">
        <div className="task-section-title">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          Completed Tasks
        </div>
        <div className="task-section-sub">Successfully completed tasks</div>
        {completed.map(t => (
          <div className="task-card completed" key={t.id}>
            <div className="task-card-title completed-title">{t.title}</div>
            <div className="task-tags">
              <PriorityBadge p={t.priority} />
              <span className="badge-completed-s">Completed</span>
              {t.completedAt && (
                <span className="completed-meta">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  {t.completedAt}
                </span>
              )}
            </div>
            <div className="task-desc">{t.desc}</div>
            <div className="task-notes"><strong>Notes: </strong><br/>{t.notes}</div>
          </div>
        ))}
      </div>
    </>
  )
}
