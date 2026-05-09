import React, { useState } from 'react'
import { Card, CardHeader, Btn } from '../components/Layout/Shared'
import styles from './pages.module.css'

const LANGUAGES = [
  { code: 'en', flag: '🇺🇸', name: 'English',    acc: 'Base',  base: true },
  { code: 'es', flag: '🇲🇽', name: 'Spanish',    acc: '99%' },
  { code: 'zh', flag: '🇨🇳', name: 'Chinese',    acc: '97%' },
  { code: 'fr', flag: '🇫🇷', name: 'French',     acc: '99%' },
  { code: 'de', flag: '🇩🇪', name: 'German',     acc: '98%' },
  { code: 'pt', flag: '🇧🇷', name: 'Portuguese', acc: '98%' },
  { code: 'tl', flag: '🇵🇭', name: 'Tagalog',    acc: '94%' },
  { code: 'vi', flag: '🇻🇳', name: 'Vietnamese', acc: '95%' },
  { code: 'ko', flag: '🇰🇷', name: 'Korean',     acc: '96%' },
  { code: 'ar', flag: '🇸🇦', name: 'Arabic',     acc: '97%' },
  { code: 'hi', flag: '🇮🇳', name: 'Hindi',      acc: '96%' },
  { code: 'ru', flag: '🇷🇺', name: 'Russian',    acc: '97%' },
]

const SAMPLE_TRANSLATIONS = {
  es: "¡Hola {{name}}! Tenemos una oferta exclusiva para ti. Obtén un 25% de descuento en tu próxima compra, solo este fin de semana. Compra ahora: {{link}}\n\nResponde STOP para cancelar.",
  zh: "您好 {{name}}！我们为您提供独家优惠。本周末仅限，下次购物可享75折优惠。立即购物：{{link}}\n\n回复STOP取消订阅。",
  fr: "Bonjour {{name}} ! Nous avons une offre exclusive pour vous. Profitez de 25 % de réduction sur votre prochain achat, ce week-end seulement. Achetez maintenant : {{link}}\n\nRépondez STOP pour vous désabonner.",
  de: "Hallo {{name}}! Wir haben ein exklusives Angebot für Sie. Erhalten Sie dieses Wochenende 25% Rabatt auf Ihren nächsten Einkauf. Jetzt einkaufen: {{link}}\n\nSTOP antworten zum Abbestellen.",
  pt: "Olá {{name}}! Temos uma oferta exclusiva para você. Ganhe 25% de desconto na sua próxima compra, apenas neste fim de semana. Compre agora: {{link}}\n\nResponda STOP para cancelar.",
  tl: "Kumusta {{name}}! Mayroon kaming eksklusibong alok para sa iyo. Makakuha ng 25% diskwento sa iyong susunod na pagbili, ngayong weekend lamang. Mamili na: {{link}}\n\nSumagot ng STOP para mag-unsubscribe.",
  vi: "Xin chào {{name}}! Chúng tôi có ưu đãi độc quyền dành cho bạn. Nhận giảm giá 25% cho lần mua hàng tiếp theo, chỉ trong cuối tuần này. Mua ngay: {{link}}\n\nTrả lời STOP để hủy đăng ký.",
  ko: "안녕하세요 {{name}}님! 특별 할인 혜택이 준비되어 있습니다. 이번 주말에만 다음 구매 시 25% 할인을 받으세요. 지금 구매하기: {{link}}\n\nSTOP으로 회신하면 구독 취소됩니다.",
  ar: "مرحباً {{name}}! لدينا عرض حصري لك. احصل على خصم 25% على طلبك القادم، هذا الأسبوع فقط. تسوق الآن: {{link}}\n\nرد بـ STOP لإلغاء الاشتراك.",
  hi: "नमस्ते {{name}}! हमारे पास आपके लिए एक विशेष ऑफर है। इस वीकेंड पर अपनी अगली खरीदारी पर 25% की छूट पाएं। अभी खरीदें: {{link}}\n\nSSTOP रिप्लाई करें अनसब्सक्राइब करने के लिए।",
  ru: "Здравствуйте, {{name}}! У нас есть эксклюзивное предложение для вас. Получите скидку 25% на следующий заказ — только в эти выходные. Купите сейчас: {{link}}\n\nОтветьте STOP для отписки.",
}

const DEFAULT_SOURCE = "Hey {{name}}! We have an exclusive offer just for you. Get 25% off your next purchase, this weekend only. Shop now: {{link}}\n\nReply STOP to unsubscribe."

export default function Translate() {
  const [selected, setSelected] = useState(['en', 'es', 'zh'])
  const [source, setSource] = useState(DEFAULT_SOURCE)
  const [activeTarget, setActiveTarget] = useState('es')

  const toggleLang = (code) => {
    if (code === 'en') return
    setSelected(prev =>
      prev.includes(code) ? prev.filter(l => l !== code) : [...prev, code]
    )
    if (!selected.includes(code)) setActiveTarget(code)
  }

  const targetLangs = LANGUAGES.filter(l => l.code !== 'en' && selected.includes(l.code))

  return (
    <div>
      <h1 className={styles.pageTitle}>Translation Engine</h1>
      <Card>
        <CardHeader title="Supported Languages" sub="Powered by Google Translate API + Microsoft Translator" />
        <div className={styles.langGrid}>
          {LANGUAGES.map(l => (
            <div
              key={l.code}
              className={`${styles.langCard} ${selected.includes(l.code) ? styles.langCardSel : ''}`}
              onClick={() => toggleLang(l.code)}
            >
              <div className={styles.langFlag}>{l.flag}</div>
              <div className={styles.langName}>{l.name}</div>
              <div className={styles.langAcc}>{l.base ? 'Base language' : `${l.acc} accuracy`}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader title="Live Translation Preview" />
        <div className={styles.translateBox}>
          <div className={styles.tbox}>
            <label>🇺🇸 Source — English</label>
            <textarea
              className={styles.textarea}
              rows={6}
              value={source}
              onChange={e => setSource(e.target.value)}
            />
          </div>
          <div className={styles.translateArrow}>
            <i className="ti ti-arrows-right-left" />
          </div>
          <div className={styles.tbox}>
            <label>
              {LANGUAGES.find(l => l.code === activeTarget)?.flag}{' '}
              {LANGUAGES.find(l => l.code === activeTarget)?.name}
            </label>
            <textarea
              className={styles.textarea}
              rows={6}
              readOnly
              value={SAMPLE_TRANSLATIONS[activeTarget] || '(Translation will appear here)'}
              style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
            />
          </div>
        </div>

        {targetLangs.length > 0 && (
          <div className={styles.langTabs}>
            {targetLangs.map(l => (
              <Btn
                key={l.code}
                small
                primary={l.code === activeTarget}
                onClick={() => setActiveTarget(l.code)}
              >
                {l.flag} {l.name}
              </Btn>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <CardHeader title="Translation Quality by Language" />
        <table className={styles.table}>
          <thead>
            <tr><th>Language</th><th>Engine</th><th>Accuracy</th><th>Custom Glossary</th><th>Status</th></tr>
          </thead>
          <tbody>
            {LANGUAGES.filter(l => !l.base).map(l => (
              <tr key={l.code}>
                <td>{l.flag} {l.name}</td>
                <td style={{ color: 'var(--text-secondary)', fontSize: 11 }}>Google + Microsoft</td>
                <td style={{ color: parseFloat(l.acc) >= 97 ? 'var(--green)' : 'var(--amber)' }}>{l.acc}</td>
                <td style={{ color: 'var(--text-secondary)' }}>—</td>
                <td><span style={{ color: selected.includes(l.code) ? 'var(--green)' : 'var(--text-secondary)', fontSize: 11 }}>{selected.includes(l.code) ? '● Active' : '○ Inactive'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
