import React, { useState } from 'react'
import { Card, CardHeader, StatusBadge, Btn } from '../components/Layout/Shared'
import styles from './pages.module.css'

const ACCOUNTS = [
  { id: 1, number: '+1 (646) 555-0192', platform: 'WhatsApp Business', type: 'WA', status: 'online',   sentToday: '12,400', limit: '80,000', quality: 'High',   qualityColor: 'var(--green)' },
  { id: 2, number: '+1 (213) 555-0188', platform: 'WhatsApp Business', type: 'WA', status: 'online',   sentToday: '9,800',  limit: '80,000', quality: 'High',   qualityColor: 'var(--green)' },
  { id: 3, number: '+1 (312) 555-0141', platform: 'WhatsApp Business', type: 'WA', status: 'limited',  sentToday: '620',    limit: '5,000',  quality: 'Medium', qualityColor: '#EF9F27' },
  { id: 4, number: '@usabot_primary',   platform: 'Telegram Bot',      type: 'TG', status: 'online',   sentToday: '8,200',  limit: 'Unlimited', quality: '—',  qualityColor: 'var(--text-secondary)' },
  { id: 5, number: '@usabot_backup',    platform: 'Telegram Bot',      type: 'TG', status: 'online',   sentToday: '3,100',  limit: 'Unlimited', quality: '—',  qualityColor: 'var(--text-secondary)' },
  { id: 6, number: 'Twilio SMS Pool A', platform: 'SMS (Twilio)',       type: 'SM', status: 'online',   sentToday: '7,300',  limit: '50,000', quality: 'High',   qualityColor: 'var(--green)' },
  { id: 7, number: 'Twilio SMS Pool B', platform: 'SMS (Twilio)',       type: 'SM', status: 'online',   sentToday: '5,100',  limit: '50,000', quality: 'High',   qualityColor: 'var(--green)' },
  { id: 8, number: '+1 (929) 555-0177', platform: 'WhatsApp Business', type: 'WA', status: 'inactive', sentToday: '0',      limit: '80,000', quality: '—',      qualityColor: 'var(--text-secondary)' },
]

const TYPE_STYLES = {
  WA: { bg: '#E1F5EE', fg: '#0F6E56' },
  TG: { bg: '#E6F1FB', fg: '#185FA5' },
  SM: { bg: '#EEEDFE', fg: '#534AB7' },
}

export default function Accounts() {
  const [accounts, setAccounts] = useState(ACCOUNTS)

  return (
    <div>
      <h1 className={styles.pageTitle}>Messaging Accounts</h1>
      <Card>
        <CardHeader
          title="Connected Accounts"
          action={<Btn primary small><i className="ti ti-plus" /> Add Account</Btn>}
        />
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Account</th><th>Platform</th><th>Status</th>
              <th>Sent Today</th><th>Daily Limit</th><th>Quality Score</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map(a => {
              const ts = TYPE_STYLES[a.type]
              return (
                <tr key={a.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className={styles.acctAvatar} style={{ background: ts.bg, color: ts.fg, width: 28, height: 28, fontSize: 10 }}>
                        {a.type}
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{a.number}</span>
                    </div>
                  </td>
                  <td>{a.platform}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td>{a.sentToday}</td>
                  <td>{a.limit}</td>
                  <td style={{ color: a.qualityColor, fontWeight: 500 }}>{a.quality}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <Btn small><i className="ti ti-settings" /></Btn>
                      <Btn small><i className="ti ti-refresh" /></Btn>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Card>

      <div className={styles.twoCol}>
        <Card>
          <CardHeader title="Add WhatsApp Business Account" />
          <div className={styles.formRow}>
            <label className={styles.formLabel}>Phone Number (US format)</label>
            <input className={styles.input} placeholder="+1 (555) 000-0000" />
          </div>
          <div className={styles.formRow}>
            <label className={styles.formLabel}>WhatsApp Business Phone Number ID</label>
            <input className={styles.input} placeholder="From Meta Business Manager" />
          </div>
          <div className={styles.formRow}>
            <label className={styles.formLabel}>Access Token</label>
            <input className={styles.input} type="password" placeholder="Permanent access token" />
          </div>
          <Btn primary><i className="ti ti-plug" /> Connect Account</Btn>
        </Card>

        <Card>
          <CardHeader title="Add Telegram Bot" />
          <div className={styles.formRow}>
            <label className={styles.formLabel}>Bot Username</label>
            <input className={styles.input} placeholder="@yourbotname" />
          </div>
          <div className={styles.formRow}>
            <label className={styles.formLabel}>Bot Token</label>
            <input className={styles.input} type="password" placeholder="From @BotFather" />
          </div>
          <Btn primary><i className="ti ti-plug" /> Connect Bot</Btn>
        </Card>
      </div>
    </div>
  )
}
