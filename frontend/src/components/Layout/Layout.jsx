import React from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import styles from './Layout.module.css'

const NAV_ITEMS = [
  { to: '/dashboard',  icon: 'ti-layout-dashboard', label: 'Dashboard' },
  { to: '/campaigns',  icon: 'ti-speakerphone',      label: 'Campaigns', badge: 3 },
  { to: '/compose',    icon: 'ti-edit',              label: 'Compose' },
  { to: '/accounts',   icon: 'ti-device-mobile',     label: 'Accounts' },
  { to: '/delivery',   icon: 'ti-send',              label: 'Delivery Log' },
  { to: '/translate',  icon: 'ti-language',          label: 'Translate' },
  { to: '/analytics',  icon: 'ti-chart-bar',         label: 'Analytics' },
]

export default function Layout() {
  const navigate = useNavigate()
  return (
    <div className={styles.app}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}><i className="ti ti-world" /></div>
          <div>
            <div className={styles.logoName}>TransMsg</div>
            <div className={styles.logoSub}>Cross-border messaging</div>
          </div>
        </div>

        <nav className={styles.nav}>
          <div className={styles.navSection}>Overview</div>
          {NAV_ITEMS.slice(0, 2).map(item => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`}>
              <i className={`ti ${item.icon}`} />
              <span>{item.label}</span>
              {item.badge && <span className={styles.badge}>{item.badge}</span>}
            </NavLink>
          ))}
          <div className={styles.navSection}>Messaging</div>
          {NAV_ITEMS.slice(2, 5).map(item => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`}>
              <i className={`ti ${item.icon}`} />
              <span>{item.label}</span>
            </NavLink>
          ))}
          <div className={styles.navSection}>Language</div>
          {NAV_ITEMS.slice(5).map(item => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`}>
              <i className={`ti ${item.icon}`} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.accountPill}>
            <div className={styles.avatar}>AK</div>
            <div>
              <div className={styles.accountName}>Admin</div>
              <div className={styles.accountRole}>Owner</div>
            </div>
            <i className="ti ti-settings" style={{ marginLeft: 'auto', color: 'var(--text-secondary)' }} />
          </div>
        </div>
      </aside>

      <div className={styles.main}>
        <div className={styles.topbar}>
          <button className={styles.btnSecondary} onClick={() => navigate('/compose')}>
            <i className="ti ti-plus" /> New Campaign
          </button>
          <button className={styles.btnPrimary}>
            <i className="ti ti-refresh" /> Sync
          </button>
        </div>
        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
