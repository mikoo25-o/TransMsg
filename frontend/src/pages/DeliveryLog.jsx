import React from 'react'
import { MetricCard, Card, CardHeader } from '../components/Layout/Shared'
import styles from './pages.module.css'

const METRICS = [
  { label: 'Delivered',  value: '122,469', sub: '98.1%', icon: 'ti-check' },
  { label: 'Failed',     value: '1,492',   sub: '1.2%',  icon: 'ti-x' },
  { label: 'Blocked',    value: '621',     sub: '0.5%',  icon: 'ti-ban' },
  { label: 'Opt-outs',   value: '248',     sub: '0.2%',  icon: 'ti-user-minus' },
]

const EVENTS = [
  { icon: 'ti-check dOk',  name: 'Batch #8841 — Summer Sale Blast',   time: 'Today 10:15 AM · WhatsApp +1 (646) 555-0192', count: '3,500 msgs', rate: '100% ✓',          cls: 'dOk' },
  { icon: 'ti-check',      name: 'Batch #8840 — New User Welcome',     time: 'Today 10:00 AM · Telegram @usabot_primary',   count: '2,100 msgs', rate: '99.3% ✓',         cls: 'dOk' },
  { icon: 'ti-alert-triangle', name: 'Batch #8839 — Reengagement Push', time: 'Today 9:30 AM · WhatsApp +1 (312) 555-0141', count: '840 msgs',   rate: '74% (rate limited)', cls: 'dFail' },
  { icon: 'ti-check',      name: 'Batch #8838 — Loyalty Program Invite', time: 'Today 8:00 AM · SMS Twilio Pool A',         count: '5,000 msgs', rate: '98.6% ✓',         cls: 'dOk' },
  { icon: 'ti-check',      name: 'Batch #8837 — Summer Sale Blast',    time: 'Today 7:00 AM · WhatsApp +1 (213) 555-0188', count: '4,200 msgs', rate: '99.1% ✓',         cls: 'dOk' },
  { icon: 'ti-clock',      name: 'Batch #8842 — Flash Deal Labor Day', time: 'Scheduled May 15, 2026 · 9:00 AM ET',        count: '50,000 msgs', rate: 'Pending',         cls: 'dPend' },
]

export default function DeliveryLog() {
  return (
    <div>
      <h1 className={styles.pageTitle}>Delivery Log</h1>
      <div className={styles.metrics}>
        {METRICS.map(m => <MetricCard key={m.label} {...m} />)}
      </div>
      <Card>
        <CardHeader title="Recent Delivery Events" sub="Last 24 hours" />
        {EVENTS.map((e, i) => (
          <div key={i} className={styles.deliveryRow}>
            <i className={`ti ${e.icon.split(' ')[0]} ${styles.deliveryIcon} ${styles[e.cls]}`} />
            <div className={styles.deliveryInfo}>
              <div className={styles.deliveryName}>{e.name}</div>
              <div className={styles.deliveryTime}>{e.time}</div>
            </div>
            <div className={styles.deliveryCount}>{e.count}</div>
            <div className={`${styles.deliveryStatus} ${styles[e.cls]}`}>{e.rate}</div>
          </div>
        ))}
      </Card>

      <Card>
        <CardHeader title="Compliance Summary" />
        <table className={styles.table}>
          <thead><tr><th>Metric</th><th>This Week</th><th>This Month</th><th>Threshold</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Opt-out Rate</td><td>0.18%</td><td>0.22%</td><td>&lt; 0.5%</td><td style={{ color: 'var(--green)' }}>✓ OK</td></tr>
            <tr><td>Spam Report Rate</td><td>0.04%</td><td>0.06%</td><td>&lt; 0.1%</td><td style={{ color: 'var(--green)' }}>✓ OK</td></tr>
            <tr><td>Delivery Failure Rate</td><td>1.2%</td><td>1.4%</td><td>&lt; 5%</td><td style={{ color: 'var(--green)' }}>✓ OK</td></tr>
            <tr><td>Block/Banned Accounts</td><td>0</td><td>1</td><td>0 per week</td><td style={{ color: 'var(--amber)' }}>⚠ Monitor</td></tr>
          </tbody>
        </table>
      </Card>
    </div>
  )
}
