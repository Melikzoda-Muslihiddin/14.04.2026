import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { editTodoAtom, todosAtom } from '../atoms/todoAtoms'

function EditModal() {
  const [editTodo, setEditTodo] = useAtom(editTodoAtom)
  const [todos, setTodos] = useAtom(todosAtom)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (editTodo) {
      setTitle(editTodo.title)
      setDescription(editTodo.description)
    }
  }, [editTodo])

  if (!editTodo) return null

  function handleSave() {
    if (!editTodo || !title.trim() || !description.trim()) return

    setTodos(
      todos.map((todo) =>
        todo.id === editTodo.id
          ? { ...todo, title, description }
          : todo
      )
    )

    setEditTodo(null)
  }

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2>Edit Todo</h2>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '100%' }}
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '100%' }}
        />
        <button onClick={handleSave}>Save</button>{' '}
        <button onClick={() => setEditTodo(null)}>Cancel</button>
      </div>
    </div>
  )
}

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}

const modalStyle: React.CSSProperties = {
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '10px',
  minWidth: '320px',
}

export default EditModal