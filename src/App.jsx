import { useState } from 'react'
import Navbar          from './components/Navbar'
import PatientCard     from './components/PatientCard'
import AlertSection    from './components/AlertSection'
import AIActions       from './components/AIActions'
import ClinicalTrends  from './components/ClinicalTrends'
import TaskQueue       from './components/TaskQueue'
import PatientOutreach from './components/PatientOutreach'

const TABS = [
  {
    id: 'ai',
    label: 'AI Actions',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
  },
  {
    id: 'trends',
    label: 'Clinical Trends',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
  {
    id: 'tasks',
    label: 'Task Queue',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
        <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
        <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
      </svg>
    ),
  },
  {
    id: 'outreach',
    label: 'Patient Outreach',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
  },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('ai')

  return (
    <>
      <Navbar />
      <div className="page">
        <div className="page-title">Patient Risk Monitoring</div>
        <PatientCard />
        <AlertSection />

        {/* Tabs */}
        <div className="tabs">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 'ai'       && <AIActions />}
        {activeTab === 'trends'   && <ClinicalTrends />}
        {activeTab === 'tasks'    && <TaskQueue />}
        {activeTab === 'outreach' && <PatientOutreach />}
      </div>
    </>
  )
}
