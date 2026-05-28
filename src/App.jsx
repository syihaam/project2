import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import TodoForm from './components/TodoForm/TodoForm'
import TodoList from './components/TodoList/TodoList'
import styles from './App.module.css'

// Dummy data awal
const initialTodos = [
  {
    id: 1,
    title: 'Belajar React Hooks',
    status: 'selesai',
    createdAt: '2026-05-25T10:00:00',
  },
  {
    id: 2,
    title: 'Buat project Todo List',
    status: 'belum',
    createdAt: '2026-05-26T14:30:00',
  },
  {
    id: 3,
    title: 'Review CSS Module',
    status: 'belum',
    createdAt: '2026-05-27T08:00:00',
  },
]

let nextId = 4

function App() {
  const [todos, setTodos] = useState(initialTodos)
  const [search, setSearch] = useState('')

  const completedCount = todos.filter((t) => t.status === 'selesai').length

  // Menambah tugas menggunakan Spread Operator (...)
  // Spread operator digunakan untuk menduplikasi array todos
  // lalu menambahkan item baru di akhir array
  const handleAdd = (title) => {
    const newTodo = {
      id: nextId++,
      title,
      status: 'belum',
      createdAt: new Date().toISOString(),
    }
    setTodos([...todos, newTodo])
  }

  // Menghapus tugas menggunakan method .filter()
  // Filter akan mengembalikan semua item yang id-nya TIDAK sama dengan id yang dihapus
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, status: todo.status === 'selesai' ? 'belum' : 'selesai' }
          : todo
      )
    )
  }

  return (
    <div className={styles.app}>
      <Navbar total={todos.length} completed={completedCount} />

      <main className={styles.main}>
        <TodoForm onAdd={handleAdd} />

        <div className={styles.searchWrapper}>
          <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Cari tugas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.searchClear} onClick={() => setSearch('')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <TodoList
          todos={todos}
          search={search}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </main>

      <footer className={styles.footer}>
        Dibuat dengan <span>React</span> &mdash; TaskFlow &copy; 2026
      </footer>
    </div>
  )
}

export default App
