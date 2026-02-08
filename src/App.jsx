import { useEffect, useState } from 'react'
import './App.css'
import FormTask from './components/FormTask'
import Tasks from './components/Task'
import axios from 'axios'

function App() {
  const [todo, setTodo] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')

  const getTodo = () => {
    axios.get('http://localhost:5000/todo')
    .then(({data}) => setTodo(data))
    .catch((e) => console.log(e))
  }

  const startEdit = (id, currentText) => {
    setEditingId(id)
    setEditingText(currentText)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingText('')
  }

  const updateTask = (id, newText) => {
    if (!id) return
    axios.patch(`http://localhost:5000/todo/${id}`, { Task: newText })
      .then(() => {
        getTodo()
        setEditingId(null)
        setEditingText('')
      })
      .catch((e) => console.log(e))
  }

  useEffect(() => {
    getTodo()
  }, [])

  return (
    <div style={{width: '800px', margin: '20px auto', border: '1px solid'}}>
      <FormTask getTodo={getTodo} />
      <Tasks
        todo={todo}
        getTodo={getTodo}
        editingId={editingId}
        setEditingId={setEditingId}
        editingText={editingText}
        setEditingText={setEditingText}
        startEdit={startEdit}
        cancelEdit={cancelEdit}
        updateTask={updateTask}
      />
    </div>
  )
}

export default App
