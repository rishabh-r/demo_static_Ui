export default function PatientCard() {
  return (
    <div className="patient-card">
      <div className="patient-top">
        <div className="patient-avatar">RM</div>
        <div className="patient-info">
          <div className="patient-name-row">
            <span className="patient-name">Robert Martinez</span>
            <span className="badge-high-risk">High Risk</span>
            <span className="badge-care-gap">Care Gap</span>
          </div>
          <div className="patient-meta">
            <span><span className="meta-label">MRN: </span><strong>MRN-789012</strong></span>
            <span><span className="meta-label">Age: </span><strong>58 years</strong></span>
            <span>
              <span className="meta-label">Programs: </span>
              <strong>Diabetes, Hypertension</strong>
            </span>
            <span>
              <span className="meta-label">Risk Score: </span>
              <strong className="risk-score">32% ASCVD</strong>
            </span>
          </div>
          <div className="patient-contacts">
            <span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.5 2 2 0 0 1 3.59 1.31h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
              </svg>
              (555) 234-5678
            </span>
            <span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              robert.martinez@email.com
            </span>
          </div>
        </div>
        <button className="mark-reviewed-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          Mark as Reviewed
        </button>
      </div>
    </div>
  )
}
