import React, { useState } from 'react'
import { Card, CardHeader, Btn } from '../components/Layout/Shared'
import styles from './pages.module.css'

const TEMPLATES = [
  { id: 'promo',    name: 'Promotion',   preview: '🎉 Exclusive deal just for you…',        body: "🎉 Hey {{name}}, you've unlocked an exclusive deal! Get 25% off your next order — this weekend only. Shop now: {{link}}\n\nReply STOP to unsubscribe." },
  { id: 'remind',   name: 'Reminder',    preview: 'Hi {{name}}, don\'t forget…',             body: "Hi {{name}}, just a friendly reminder about your upcoming appointment on {{date}} at {{time}}.\n\nNeed to reschedule? Reply or call us at {{phone}}.\n\nReply STOP to unsubscribe." },
  { id: 'onboard',  name: 'Onboarding',  preview: 'Welcome! Here\'s how to get started…',   body: "Welcome to {{brand}}, {{name}}! 🎊\n\nHere's how to get started:\n1. Complete your profile → {{link}}\n2. Explore features\n3. Reach out if you need help\n\nReply STOP to unsubscribe." },
  { id: 'custom',   name: 'Custom',      preview: 'Write your own message…',                 body: '' },
]

const LANGUAGES = [
  { code: 'en', flag: '🇺🇸', name: 'English',    acc: 'Base' },
  { code: 'es', flag: '🇲🇽', name: 'Spanish',    acc: '99%' },
  { code: 'zh', flag: '🇨🇳', name: 'Chinese',    acc: '97%' },
  { code: 'fr', flag: '🇫🇷', name: 'French',     acc: '99%' },
  { code: 'de', flag: '🇩🇪', name: 'German',     acc: '98%' },
  { code: 'pt', flag: '🇧🇷', name: 'Portuguese', acc: '98%' },
  { code: 'tl', flag: '🇵🇭', name: 'Tagalog',    acc: '94%' },
  { code: 'vi', flag: '🇻🇳', name: 'Vietnamese', acc: '95%' },
]

export default function Compose() {
  const [selectedTpl, setSelectedTpl] = useState('promo')
  const [body, setBody] = useState(TEMPLATES[0].body)
  const [selectedLangs, setSelectedLangs] = useState(['en', 'es'])

  const handleTpl = (tpl) => {
    setSelectedTpl(tpl.id)
    setBody(tpl.body)
  }

  const toggleLang = (code) => {
    if (code === 'en') return
    setSelectedLangs(prev =>
      prev.includes(code) ? prev.filter(l => l !== code) : [...prev, code]
    )
  }

  return (
    <div>
      <h1 className={styles.pageTitle}>Compose Message</h1>
      <div className={styles.twoCol}>
        {/* Left — message */}
        <div>
          <Card>
            <CardHeader title="Message Template" />
            <div className={styles.formRow}>
              <label className={styles.formLabel}>Select Template</label>
              <div className={styles.tplGrid}>
                {TEMPLATES.map(t => (
                  <div
                    key={t.id}
                    className={`${styles.tplCard} ${selectedTpl === t.id ? styles.tplCardSel : ''}`}
                    onClick={() => handleTpl(t)}
                  >
                    <div className={styles.tplName}>{t.name}</div>
                    <div className={styles.tplPreview}>{t.preview}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.formRow}>
              <label className={styles.formLabel}>Message Body</label>
              <textarea
                className={styles.textarea}
                rows={7}
                value={body}
                onChange={e => setBody(e.target.value)}
                placeholder="Write your message here… Use {{name}}, {{link}}, {{date}} as placeholders."
              />
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>
                {body.length} characters · Use {`{{name}}`}, {`{{link}}`}, {`{{date}}`} as placeholders
              </div>
            </div>

            <div className={styles.formRow}>
              <label className={styles.formLabel}>Target Languages</label>
              <div className={styles.langGrid}>
                {LANGUAGES.map(l => (
                  <div
                    key={l.code}
                    className={`${styles.langCard} ${selectedLangs.includes(l.code) ? styles.langCardSel : ''}`}
                    onClick={() => toggleLang(l.code)}
                  >
                    <div className={styles.langFlag}>{l.flag}</div>
                    <div className={styles.langName}>{l.name}</div>
                    <div className={styles.langAcc}>{l.acc === 'Base' ? 'Base language' : `${l.acc} accuracy`}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Right — audience & schedule */}
        <div>
          <Card>
            <CardHeader title="Audience & Schedule" />

            <div className={styles.formRow}>
              <label className={styles.formLabel}>Target Accounts</label>
              <div className={styles.tagList}>
                <span className={styles.tag} style={{ background: '#E1F5EE', color: '#085041' }}>
                  WA +1 (646) 555-0192 <i className="ti ti-x" />
                </span>
                <span className={styles.tag} style={{ background: '#E1F5EE', color: '#085041' }}>
                  WA +1 (213) 555-0188 <i className="ti ti-x" />
                </span>
                <span className={styles.tag} style={{ background: '#EEEDFE', color: '#534AB7' }}>
                  SMS Twilio Pool <i className="ti ti-x" />
                </span>
              </div>
              <Btn small><i className="ti ti-plus" /> Add account</Btn>
            </div>

            <div className={styles.formRow}>
              <label className={styles.formLabel}>Recipient Count</label>
              <input type="number" className={styles.input} defaultValue={50000} />
            </div>

            <div className={styles.formRow}>
              <label className={styles.formLabel}>Campaign Name</label>
              <input type="text" className={styles.input} placeholder="e.g. Summer Sale Blast" />
            </div>

            <div className={styles.formRow}>
              <label className={styles.formLabel}>Schedule Date & Time (ET)</label>
              <input type="datetime-local" className={styles.input} defaultValue="2026-05-15T09:00" />
            </div>

            <div className={styles.formRow}>
              <label className={styles.formLabel}>Send Pacing</label>
              <select className={styles.select} style={{ width: '100%' }}>
                <option>100 / minute</option>
                <option>500 / minute</option>
                <option selected>1,000 / minute</option>
                <option>2,000 / minute</option>
                <option>5,000 / minute</option>
              </select>
            </div>

            <div className={styles.formRow}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked />
                Only message opted-in contacts (required for compliance)
              </label>
            </div>

            <div className={styles.formRow}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked />
                Include opt-out footer on each message
              </label>
            </div>

            <div className={styles.actionRow}>
              <Btn>Save Draft</Btn>
              <Btn primary><i className="ti ti-send" /> Schedule Campaign</Btn>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
