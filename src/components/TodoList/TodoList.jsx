import TodoItem from '../TodoItem/TodoItem'
import EmptyState from '../EmptyState/EmptyState'
import styles from './TodoList.module.css'

function TodoList({ todos, search, onToggle, onDelete }) {
  // Filter berdasarkan pencarian
  const filtered = todos.filter((todo) =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  )

  if (filtered.length === 0) {
    return <EmptyState search={search} />
  }

  return (
    <div className={styles.list}>
      {filtered.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default TodoList
