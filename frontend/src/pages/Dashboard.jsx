import React from 'react'
import { useNavigate } from 'react-router-dom'
import { MetricCard, Card, CardHeader, StatusBadge, ProgressBar, Btn } from '../components/Layout/Shared'
import styles from './pages.module.css'

const METRICS = [
  { label: 'Messages Sent',    value: '124,830', sub: '↑ 18% this week', subType: 'up',   icon: 'ti-send' },
  { label: 'Delivery Rate',    value: '98.1%',   sub: '↑ 0.4 pts',      subType: 'up',   icon: 'ti-check' },
  { label: 'Languages Active', value: '8',       sub: 'This month',                        icon: 'ti-language' },
  { label: 'Active Accounts',  value: '12',      sub: '1 needs attention', subType: 'down', icon: 'ti-device-mobile' },
]

const CAMPAIGNS = [
  { name: 'Summer Sale Blast',      status: 'active',    progress: 68, sent: '42,200' },
  { name: 'New User Welcome',       status: 'active',    progress: 91, sent: '18,700' },
  { name: 'Flash Deal — Labor Day', status: 'scheduled', progress: 0,  sent: '0' },
  { name: 'Reengagement Push',      status: 'paused',    progress: 44, sent: '9,100' },
]

const ACCOUNTS = [
  { name: '+1 (646) 555-0192', platform: 'WhatsApp Business',       sent: '38,400', health: 'ok',   initials: 'WA', bg: '#E1F5EE', fg: '#0F6E56' },
  { name: '+1 (213) 555-0188', platform: 'WhatsApp Business',       sent: '29,100', health: 'ok',   initials: 'WA', bg: '#E1F5EE', fg: '#0F6E56' },
  { name: '@usabot_primary',   platform: 'Telegram Bot',             sent: '21,300', health: 'ok',   initials: 'TG', bg: '#E6F1FB', fg: '#185FA5' },
  { name: '+1 (312) 555-0141', platform: 'WhatsApp — Rate Limited', sent: '520',    health: 'warn', initials: 'WA', bg: '#FAECE7', fg: '#993C1D' },
  { name: 'Twilio SMS Pool',   platform: 'SMS (Twilio)',             sent: '15,510', health: 'ok',   initials: 'SM', bg: '#EEEDFE', fg: '#534AB7' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  return (
    <div>
      <h1 className={styles.pageTitle}>Dashboard</h1>
      <div className={styles.metrics}>
        {METRICS.map(m => <MetricCard key={m.label} {...m} />)}
      </div>
      <div className={styles.twoCol}>
        <Card>
          <CardHeader
            title="Active Campaigns"
            action={<Btn small onClick={() => navigate('/campaigns')}>View all</Btn>}
          />
          <table className={styles.table}>
            <thead><tr><th>Name</th><th>Status</th><th>Progress</th><th>Sent</th></tr></thead>
            <tbody>
              {CAMPAIGNS.map(c => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td><ProgressBar value={c.progress} /></td>
                  <td>{c.sent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <CardHeader title="Account Health" />
          {ACCOUNTS.map(a => (
            <div key={a.name} className={styles.acctRow}>
              <div className={styles.acctAvatar} style={{ background: a.bg, color: a.fg }}>{a.initials}</div>
              <div className={styles.acctInfo}>
                <div className={styles.acctName}>{a.name}</div>
                <div className={styles.acctMeta}>{a.platform} · {a.sent} sent</div>
              </div>
              <div className={`${styles.healthDot} ${styles[a.health]}`} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}
