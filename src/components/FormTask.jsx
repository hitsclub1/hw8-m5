import { useState } from 'react'
import axios from 'axios'

export default function FormTask({ getTodo }) {
  const [task, setTask] = useState('')
  const createTask = () => {
    if(!task) return;
    axios.post('http://localhost:5000/todo', {Task: task, status: false})
    .then(() => {
      if (typeof getTodo === 'function') getTodo();
       setTask('')
      })
    .catch((e) => console.log(e))
  }
  return (   
    <div>
        <h2>Add New Task</h2>
   <input type="text" value={task} onChange={(e) => setTask(e.target.value)}/>
   <button onClick={createTask}>Add Task</button>
    </div>
  )
}
