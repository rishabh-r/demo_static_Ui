import { useState } from 'react'

const ACTIONS = [
  {
    id: 1,
    title: 'Urgent Patient Outreach - Phone Call',
    priority: 'high',
    timeframe: 'Within 24 hours',
    desc: 'Contact patient within 24 hours to discuss medication adherence and appointment no-shows',
    rationale: 'Multiple care gaps detected including 45-day medication gap and missed cardiology appointment',
  },
  {
    id: 2,
    title: 'Medication Reconciliation',
    priority: 'high',
    timeframe: 'Within 48 hours',
    desc: 'Review current medications, identify barriers to adherence, discuss pharmacy access',
    rationale: 'Lisinopril and Metformin gaps exceed 30 days, contributing to deteriorating vitals',
  },
  {
    id: 3,
    title: 'Reschedule Cardiology Appointment',
    priority: 'medium',
    timeframe: 'Within 1 week',
    desc: 'Schedule follow-up cardiology appointment and address barriers to attendance',
    rationale: 'Missed scheduled appointment on Feb 10, 2026 - patient may need transportation assistance',
  },
  {
    id: 4,
    title: 'Send Educational Materials',
    priority: 'medium',
    timeframe: 'Within 48 hours',
    desc: 'Share diabetes and hypertension management resources via patient portal',
    rationale: 'Patient education may improve understanding of medication importance and self-management',
  },
  {
    id: 5,
    title: 'Provider Alert',
    priority: 'high',
    timeframe: 'Within 24 hours',
    desc: 'Notify PCP of deteriorating BP trends and medication non-adherence via secure message',
    rationale: 'Provider may need to adjust treatment plan given worsening clinical indicators',
  },
  {
    id: 6,
    title: 'Social Determinants Screening',
    priority: 'low',
    timeframe: 'During next contact',
    desc: 'Assess financial, transportation, and social barriers affecting care engagement',
    rationale: 'Multiple missed appointments and medication gaps suggest potential social barriers',
  },
]

function PriorityBadge({ priority }) {
  if (priority === 'high')   return <span className="badge-high-p">High Priority</span>
  if (priority === 'medium') return <span className="badge-medium-p">Medium Priority</span>
  return <span className="badge-low-p">Low Priority</span>
}

export default function AIActions() {
  const [selected, setSelected] = useState(new Set())

  const toggle = (id) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div className="section-card">
      <div className="actions-header">
        <div>
          <div className="actions-title">AI-Recommended Actions</div>
          <div className="section-sub" style={{marginBottom:0}}>Select actions to approve and create tasks ({selected.size} selected)</div>
        </div>
        <button className="approve-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Approve Selected ({selected.size})
        </button>
      </div>
      <div style={{marginTop:'16px'}}>
        {ACTIONS.map(action => (
          <div className="action-card" key={action.id}>
            <input
              type="checkbox"
              checked={selected.has(action.id)}
              onChange={() => toggle(action.id)}
            />
            <div className="action-card-body">
              <div className="action-title">{action.title}</div>
              <div className="action-tags">
                <PriorityBadge priority={action.priority} />
                <span className="tag-time">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {action.timeframe}
                </span>
              </div>
              <div className="action-desc">{action.desc}</div>
              <div className="rationale-box">
                <strong>AI Rationale: </strong>{action.rationale}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
