import styles from './EmptyState.module.css'

function EmptyState({ search }) {
  return (
    <div className={styles.container}>
      <svg className={styles.icon} viewBox="0 0 80 80" fill="none">
        <rect x="8" y="16" width="64" height="56" rx="8" stroke="currentColor" strokeWidth="2" opacity="0.2" />
        <path d="M24 36h32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.15" />
        <path d="M24 44h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.1" />
        <circle cx="40" cy="30" r="14" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path d="M49 37l6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      </svg>
      {search ? (
        <>
          <h3 className={styles.title}>Tidak ada hasil</h3>
          <p className={styles.text}>
            Tidak ditemukan tugas dengan kata kunci "<strong>{search}</strong>"
          </p>
        </>
      ) : (
        <>
          <h3 className={styles.title}>Belum ada tugas</h3>
          <p className={styles.text}>
            Tambahkan tugas pertamamu dengan form di atas
          </p>
        </>
      )}
    </div>
  )
}

export default EmptyState
