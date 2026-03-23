export default function AlertSection() {
  return (
    <>
      {/* Alert Triggers */}
      <div className="section-card">
        <div className="section-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span className="section-title">Alert Triggers &amp; Risk Drivers</span>
        </div>
        <div className="section-sub">AI-detected issues requiring immediate attention</div>

        <div className="alert-grid">
          {/* Uncontrolled Hypertension */}
          <div className="alert-card red">
            <div className="alert-card-header">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              <span className="alert-card-title">Uncontrolled Hypertension</span>
            </div>
            <div className="alert-card-desc">Latest: 165/105 mmHg (Target: &lt;130/80)</div>
            <span className="badge-critical">Critical</span>
          </div>

          {/* Medication Non-Adherence */}
          <div className="alert-card orange">
            <div className="alert-card-header">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
              <span className="alert-card-title">Medication Non-Adherence</span>
            </div>
            <div className="alert-card-desc">45-day gap in Lisinopril, Metformin</div>
            <span className="badge-high-p">High Priority</span>
          </div>

          {/* Missed Appointments */}
          <div className="alert-card yellow">
            <div className="alert-card-header">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span className="alert-card-title">Missed Appointments</span>
            </div>
            <div className="alert-card-desc">No-show: Cardiology (Feb 10, 2026)</div>
            <span className="badge-medium-p">Medium Priority</span>
          </div>
        </div>
      </div>

      {/* Deteriorating Clinical Trends */}
      <div className="section-card">
        <div className="section-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
            <polyline points="17 6 23 6 23 12"/>
          </svg>
          <span className="section-title">Deteriorating Clinical Trends</span>
        </div>
        <div className="trends-row" style={{marginTop:'10px'}}>
          <span>BP Trend: <span className="trend-val">+17 mmHg systolic (6 weeks)</span></span>
          <span>HbA1c: <span className="trend-val">8.6% (Target: &lt;7%)</span></span>
          <span>LDL: <span className="trend-val">172 mg/dL (Target: &lt;100)</span></span>
        </div>
      </div>
    </>
  )
}
