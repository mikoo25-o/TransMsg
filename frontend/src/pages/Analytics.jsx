import React from 'react'
import { MetricCard, Card, CardHeader } from '../components/Layout/Shared'
import styles from './pages.module.css'

const METRICS = [
  { label: 'Open Rate',      value: '71.2%', sub: '↑ 5.1 pts vs last month', subType: 'up', icon: 'ti-eye' },
  { label: 'Response Rate',  value: '14.8%', sub: '↑ 2.3 pts',               subType: 'up', icon: 'ti-message' },
  { label: 'Opt-out Rate',   value: '0.22%', sub: '↓ 0.05 pts',              subType: 'up', icon: 'ti-user-minus' },
  { label: 'Cost / Message', value: '$0.004', sub: 'Avg across platforms',                   icon: 'ti-coin' },
]

const BAR_DATA = [
  { day: 'Mon', val: 16200 },
  { day: 'Tue', val: 21400 },
  { day: 'Wed', val: 18900 },
  { day: 'Thu', val: 24100 },
  { day: 'Fri', val: 27300 },
  { day: 'Sat', val: 19800 },
  { day: 'Sun', val: 13400 },
]
const MAX = Math.max(...BAR_DATA.map(b => b.val))

const LANG_STATS = [
  { lang: '🇺🇸 English',    sent: '72,400', delivered: '71,100', rate: '98.2%', optOut: '124', rateColor: 'var(--green)' },
  { lang: '🇲🇽 Spanish',    sent: '31,600', delivered: '30,800', rate: '97.5%', optOut:  '68', rateColor: 'var(--green)' },
  { lang: '🇨🇳 Chinese',    sent: '12,400', delivered: '11,900', rate: '96.0%', optOut:  '22', rateColor: 'var(--green)' },
  { lang: '🇫🇷 French',     sent:  '4,200', delivered:  '4,040', rate: '96.2%', optOut:  '14', rateColor: 'var(--green)' },
  { lang: '🇻🇳 Vietnamese', sent:  '2,800', delivered:  '2,610', rate: '93.2%', optOut:  '12', rateColor: 'var(--amber)' },
  { lang: '🇵🇭 Tagalog',   sent:  '1,430', delivered:  '1,330', rate: '93.0%', optOut:   '8', rateColor: 'var(--amber)' },
]

export default function Analytics() {
  return (
    <div>
      <h1 className={styles.pageTitle}>Analytics</h1>
      <div className={styles.metrics}>
        {METRICS.map(m => <MetricCard key={m.label} {...m} />)}
      </div>

      <div className={styles.twoCol}>
        <Card>
          <CardHeader title="Messages Sent — Last 7 Days" />
          <div className={styles.chartBars}>
            {BAR_DATA.map(b => (
              <div key={b.day} className={styles.barWrap}>
                <div className={styles.bar} style={{ height: Math.round((b.val / MAX) * 88) }} />
                <div className={styles.barLabel}>{b.day}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            {BAR_DATA.map(b => (
              <div key={b.day} style={{ flex: 1, textAlign: 'center', fontSize: 10, color: 'var(--text-secondary)' }}>
                {(b.val / 1000).toFixed(1)}k
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Platform Breakdown" />
          <div className={styles.donutWrap}>
            <svg width="90" height="90" viewBox="0 0 90 90">
              <circle cx="45" cy="45" r="32" fill="none" stroke="#25D366" strokeWidth="16" strokeDasharray="122 80" strokeDashoffset="0" />
              <circle cx="45" cy="45" r="32" fill="none" stroke="#2AABEE" strokeWidth="16" strokeDasharray="51 151" strokeDashoffset="-122" />
              <circle cx="45" cy="45" r="32" fill="none" stroke="#8A4FFF" strokeWidth="16" strokeDasharray="29 173" strokeDashoffset="-173" />
              <circle cx="45" cy="45" r="16" fill="var(--bg-primary)" />
            </svg>
            <div className={styles.donutLegend}>
              <div className={styles.legendItem}><div className={styles.legendDot} style={{ background: '#25D366' }} />WhatsApp — 60%</div>
              <div className={styles.legendItem}><div className={styles.legendDot} style={{ background: '#2AABEE' }} />Telegram — 25%</div>
              <div className={styles.legendItem}><div className={styles.legendDot} style={{ background: '#8A4FFF' }} />SMS — 15%</div>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Delivery & Engagement by Language" />
        <table className={styles.table}>
          <thead>
            <tr><th>Language</th><th>Sent</th><th>Delivered</th><th>Rate</th><th>Opt-outs</th></tr>
          </thead>
          <tbody>
            {LANG_STATS.map(l => (
              <tr key={l.lang}>
                <td>{l.lang}</td>
                <td>{l.sent}</td>
                <td>{l.delivered}</td>
                <td style={{ color: l.rateColor, fontWeight: 500 }}>{l.rate}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{l.optOut}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card>
        <CardHeader title="Top Performing Campaigns — This Month" />
        <table className={styles.table}>
          <thead><tr><th>Campaign</th><th>Sent</th><th>Open Rate</th><th>Response Rate</th><th>Revenue Attributed</th></tr></thead>
          <tbody>
            <tr><td>Summer Sale Blast</td><td>62,000</td><td style={{ color: 'var(--green)' }}>74.1%</td><td>16.3%</td><td style={{ fontWeight: 500 }}>$48,200</td></tr>
            <tr><td>New User Welcome</td><td>20,500</td><td style={{ color: 'var(--green)' }}>82.4%</td><td>22.1%</td><td style={{ fontWeight: 500 }}>$21,800</td></tr>
            <tr><td>Loyalty Program Invite</td><td>18,000</td><td style={{ color: 'var(--green)' }}>69.8%</td><td>12.4%</td><td style={{ fontWeight: 500 }}>$14,100</td></tr>
            <tr><td>Reengagement Push</td><td>20,700</td><td style={{ color: 'var(--amber)' }}>51.2%</td><td>7.8%</td><td style={{ fontWeight: 500 }}>$6,900</td></tr>
          </tbody>
        </table>
      </Card>
    </div>
  )
}
