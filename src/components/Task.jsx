import axios from 'axios'

export default function Tasks({ todo = [], getTodo, editingId, setEditingId, editingText, setEditingText, startEdit, cancelEdit, updateTask }) {
    const deleteTask = (id) => {
        axios.delete(`http://localhost:5000/todo/${id}`)
            .then(() => getTodo())
            .catch((e) => console.log(e))
    }

    return (
        <ul>
            {
                todo?.map((t) => (
                    <div key={t.id} style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                        {editingId === t.id ? (
                            <>
                                <input value={editingText} onChange={(e) => setEditingText(e.target.value)} />
                                <button onClick={() => updateTask(t.id, editingText)}>Confirm</button>
                                <button onClick={() => cancelEdit()}>Cancel</button>
                            </>
                        ) : (
                            <>
                                <li style={t.status ? {textDecoration: 'line-through'} : {textDecoration: 'none'}}>{t.Task}</li>
                                <div style={{display: 'flex', gap: '10px'}}>
                                    <button onClick={() => deleteTask(t.id)}>delete</button>
                                    <button onClick={() => startEdit(t.id, t.Task)}>edit</button>
                                </div>
                            </>
                        )}
                    </div>
                ))
            }
        </ul>
    )
}
