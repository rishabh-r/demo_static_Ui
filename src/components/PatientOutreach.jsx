import { useState } from 'react'

const DEFAULT_MSG = `Hello Robert,

This is [Coordinator Name] from your care team. We noticed you may have missed some medication refills and your recent cardiology appointment. We're here to help and want to make sure you have everything you need.

Could we schedule a time to talk about any challenges you're facing with your medications or appointments? We can also help with:
- Medication refills and pharmacy assistance
- Rescheduling appointments
- Transportation support

Please call us at (555) 123-4567 or reply to this message. We're here to support your health goals.

Best regards,
Care Coordination Team`

export default function PatientOutreach() {
  const [message, setMessage] = useState(DEFAULT_MSG)

  return (
    <>
      {/* Channel cards */}
      <div className="outreach-grid">
        <div className="outreach-channel blue">
          <div className="channel-icon blue">📞</div>
          <div className="channel-title">Phone Call</div>
          <div className="channel-desc">Direct phone outreach to discuss care gaps</div>
          <button className="btn-initiate blue">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.5 2 2 0 0 1 3.59 1.31h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
            </svg>
            Initiate Call
          </button>
        </div>

        <div className="outreach-channel green">
          <div className="channel-icon green">💬</div>
          <div className="channel-title">SMS Message</div>
          <div className="channel-desc">Send text reminder for medication refill</div>
          <button className="btn-initiate green">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Send SMS
          </button>
        </div>

        <div className="outreach-channel purple">
          <div className="channel-icon purple">✉️</div>
          <div className="channel-title">Email Portal</div>
          <div className="channel-desc">Send educational materials via portal</div>
          <button className="btn-initiate purple">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Send Email
          </button>
        </div>
      </div>

      {/* Message template */}
      <div className="template-box">
        <div className="template-title">Outreach Communication Template</div>
        <div className="template-sub">Customize message for patient contact</div>
        <div className="template-label">Message</div>
        <textarea
          className="template-textarea"
          value={message}
          onChange={e => setMessage(e.target.value)}
          rows={12}
        />
        <div className="template-btns">
          <button className="btn-send-patient">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
            Send to Patient
          </button>
          <button className="btn-save-template">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            Save as Template
          </button>
        </div>
      </div>
    </>
  )
}
