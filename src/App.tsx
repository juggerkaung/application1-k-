import { useState } from 'react'

type User = { id: number; username: string; password: string }

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [mode, setMode] = useState<'create' | 'edit' | null>(null)
  const [form, setForm] = useState({ username: '', password: '' })
  const [editingId, setEditingId] = useState<number | null>(null)

  function openCreate() {
    setForm({ username: '', password: '' })
    setEditingId(null)
    setMode('create')
  }

  function openEdit(user: User) {
    setForm({ username: user.username, password: user.password })
    setEditingId(user.id)
    setMode('edit')
  }

  function save() {
    if (!form.username) return
    if (mode === 'create') {
      setUsers((u) => [...u, { id: Date.now(), username: form.username, password: form.password }])
    } else if (mode === 'edit' && editingId != null) {
      setUsers((u) => u.map((x) => (x.id === editingId ? { ...x, username: form.username, password: form.password } : x)))
    }
    setMode(null)
    setForm({ username: '', password: '' })
    setEditingId(null)
  }

  function remove(id: number) {
    setUsers((u) => u.filter((x) => x.id !== id))
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Segoe UI, Roboto, Arial, sans-serif' }}>
      <h2>Simple Users (Create / Edit / Delete)</h2>

      <div style={{ marginBottom: 12 }}>
        <button onClick={openCreate}>Create</button>
        <button onClick={() => { setMode(null); setForm({ username: '', password: '' }); setEditingId(null) }} style={{ marginLeft: 8 }}>
          Close Form
        </button>
      </div>

      {mode && (
        <div style={{ border: '1px solid #ddd', padding: 12, marginBottom: 12, maxWidth: 420 }}>
          <div style={{ marginBottom: 8 }}>
            <label>
              Username :{' '}
              <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
            </label>
          </div>
          <div style={{ marginBottom: 8 }}>
            <label>
              Password :{' '}
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </label>
          </div>
          <div>
            <button onClick={save}>{mode === 'create' ? 'Add' : 'Update'}</button>
            <button onClick={() => { setMode(null); setForm({ username: '', password: '' }); setEditingId(null) }} style={{ marginLeft: 8 }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <div>
        <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
          {users.length === 0 && <li>No users created yet.</li>}
          {users.map((u) => (
            <li key={u.id} style={{ marginBottom: 8 }}>
              <strong>{u.username}</strong> &mdash; {u.password}
              <button onClick={() => openEdit(u)} style={{ marginLeft: 8 }}>Edit</button>
              <button onClick={() => remove(u.id)} style={{ marginLeft: 8 }}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
