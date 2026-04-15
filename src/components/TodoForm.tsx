import { useAtom } from 'jotai'
import { useState } from 'react'
import { todosAtom } from '../atoms/todoAtoms'

function TodoForm() {
  const [todos, setTodos] = useAtom(todosAtom)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleAddTodo(e: React.FormEvent) {
    e.preventDefault()

    if (!title.trim() || !description.trim()) return

    const newTodo = {
      id: Date.now(),
      title,
      description,
      completed: false,
    }

    setTodos([...todos, newTodo])
    setTitle('')
    setDescription('')
  }

  return (
    <form onSubmit={handleAddTodo} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <button type="submit">Add Todo</button>
    </form>
  )
}

export default TodoForm