import React from 'react'
import styles from './Shared.module.css'

export function MetricCard({ label, value, sub, subType, icon }) {
  return (
    <div className={styles.metric}>
      <div className={styles.metricLabel}>
        {icon && <i className={`ti ${icon}`} />} {label}
      </div>
      <div className={styles.metricValue}>{value}</div>
      {sub && <div className={`${styles.metricSub} ${subType === 'up' ? styles.up : subType === 'down' ? styles.down : ''}`}>{sub}</div>}
    </div>
  )
}

export function Card({ children, className = '' }) {
  return <div className={`${styles.card} ${className}`}>{children}</div>
}

export function CardHeader({ title, sub, action }) {
  return (
    <div className={styles.cardHeader}>
      <div>
        <div className={styles.cardTitle}>{title}</div>
        {sub && <div className={styles.cardSub}>{sub}</div>}
      </div>
      {action}
    </div>
  )
}

export function StatusBadge({ status }) {
  const map = {
    active:    { label: '● Active',    cls: styles.sActive },
    scheduled: { label: '◷ Scheduled', cls: styles.sScheduled },
    draft:     { label: '○ Draft',     cls: styles.sDraft },
    paused:    { label: '⏸ Paused',    cls: styles.sPaused },
    limited:   { label: '⚠ Rate limited', cls: styles.sPaused },
    inactive:  { label: '○ Inactive',  cls: styles.sDraft },
    online:    { label: '● Online',    cls: styles.sActive },
    pending:   { label: '◷ Pending',   cls: styles.sScheduled },
  }
  const s = map[status] || { label: status, cls: '' }
  return <span className={`${styles.badge} ${s.cls}`}>{s.label}</span>
}

export function Btn({ children, primary, small, onClick, type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.btn} ${primary ? styles.btnPrimary : ''} ${small ? styles.btnSmall : ''}`}
    >
      {children}
    </button>
  )
}

export function ProgressBar({ value }) {
  return (
    <div className={styles.progressBar}>
      <div className={styles.progressFill} style={{ width: `${value}%` }} />
    </div>
  )
}
