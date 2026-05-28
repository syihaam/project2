import styles from './Navbar.module.css'

function Navbar({ total, completed }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <svg className={styles.logo} viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="currentColor" opacity="0.15" />
            <path d="M8 16l4 4 12-12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h1 className={styles.title}>TaskFlow</h1>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{total}</span>
            <span className={styles.statLabel}>Total</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={`${styles.statValue} ${styles.completed}`}>{completed}</span>
            <span className={styles.statLabel}>Selesai</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={`${styles.statValue} ${styles.pending}`}>{total - completed}</span>
            <span className={styles.statLabel}>Pending</span>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
