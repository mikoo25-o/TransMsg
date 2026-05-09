import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, StatusBadge, Btn } from '../components/Layout/Shared'
import styles from './pages.module.css'

const CAMPAIGNS = [
  { name: 'Summer Sale Blast',       status: 'active',    platform: 'WhatsApp', langs: 'EN, ES',     sent: '42,200', total: '62,000', rate: '98.4%', date: 'May 1' },
  { name: 'New User Welcome',        status: 'active',    platform: 'WhatsApp', langs: 'EN, ES, ZH', sent: '18,700', total: '20,500', rate: '99.1%', date: 'Apr 29' },
  { name: 'Flash Deal — Labor Day',  status: 'scheduled', platform: 'SMS',      langs: 'EN, ES',     sent: '0',      total: '50,000', rate: '—',     date: 'May 7' },
  { name: 'Reengagement Push',       status: 'paused',    platform: 'WhatsApp', langs: 'EN',         sent: '9,100',  total: '20,700', rate: '97.2%', date: 'Apr 22' },
  { name: 'Holiday Preview Drop',    status: 'draft',     platform: 'Telegram', langs: 'EN, FR, DE', sent: '0',      total: '15,000', rate: '—',     date: 'May 8' },
  { name: 'Loyalty Program Invite',  status: 'active',    platform: 'SMS',      langs: 'EN, ES',     sent: '11,300', total: '18,000', rate: '97.8%', date: 'Apr 25' },
]

export default function Campaigns() {
  const navigate = useNavigate()
  return (
    <div>
      <h1 className={styles.pageTitle}>Campaigns</h1>
      <Card>
        <CardHeader
          title="All Campaigns"
          action={<Btn primary small onClick={() => navigate('/compose')}><i className="ti ti-plus" /> New Campaign</Btn>}
        />
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Campaign</th><th>Status</th><th>Platform</th>
              <th>Languages</th><th>Sent / Total</th><th>Delivery %</th><th>Created</th><th></th>
            </tr>
          </thead>
          <tbody>
            {CAMPAIGNS.map(c => (
              <tr key={c.name}>
                <td><strong style={{ fontWeight: 500 }}>{c.name}</strong></td>
                <td><StatusBadge status={c.status} /></td>
                <td>{c.platform}</td>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{c.langs}</span></td>
                <td>{c.sent} / {c.total}</td>
                <td style={{ color: c.rate !== '—' ? 'var(--green)' : 'var(--text-secondary)' }}>{c.rate}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{c.date}</td>
                <td><Btn small><i className="ti ti-edit" /></Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
