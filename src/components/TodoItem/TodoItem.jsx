import styles from './TodoItem.module.css'

function formatDate(dateStr) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now - date
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return 'Hari ini'
  if (days === 1) return 'Kemarin'
  if (days < 7) return `${days} hari lalu`

  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`${styles.card} ${todo.status === 'selesai' ? styles.done : ''}`}>
      <button
        className={`${styles.checkbox} ${todo.status === 'selesai' ? styles.checked : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.status === 'selesai' ? 'Tandai belum selesai' : 'Tandai selesai'}
      >
        {todo.status === 'selesai' && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        )}
      </button>

      <div className={styles.content}>
        <span className={`${styles.title} ${todo.status === 'selesai' ? styles.strikethrough : ''}`}>
          {todo.title}
        </span>
        <span className={styles.date}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          {formatDate(todo.createdAt)}
        </span>
      </div>

      <button
        className={styles.deleteBtn}
        onClick={() => onDelete(todo.id)}
        aria-label="Hapus tugas"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18" />
          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" />
          <path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
          <line x1="10" y1="11" x2="10" y2="17" />
          <line x1="14" y1="11" x2="14" y2="17" />
        </svg>
      </button>
    </div>
  )
}

export default TodoItem
