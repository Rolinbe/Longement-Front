import React from 'react'

function StatCard({ label, value, icon, hint, badge, badgeTone }) {
  const icons = {
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    'user-check': <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="m16 11 2 2 4-4" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    door: <><path d="M4 21h16M6 21V4.8a1 1 0 0 1 .8-1l10-2A1 1 0 0 1 18 2.8V21" /><path d="M14 12h.01" /></>,
  }
  return (
    <article className="dashboard-stat-card" aria-label={`${label} : ${value}`}>
      <div className="dashboard-stat-card-top">
        <span className="dashboard-stat-card-label">{label}</span>
        <span className="dashboard-stat-card-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{icons[icon]}</svg>
        </span>
      </div>
      <p className="dashboard-stat-card-value">{value}</p>
      <div className="dashboard-stat-card-bottom">
        {badge !== null && badge !== undefined && <span className={`dashboard-stat-badge dashboard-stat-badge--${badgeTone || 'neutral'}`}>{badge}</span>}
        <span className="dashboard-stat-card-hint">{hint}</span>
      </div>
    </article>
  )
}

export default StatCard
