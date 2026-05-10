import './TodoList.css'
import uuid  from 'react-uuid'
import { useState } from 'react'
function TodoList() {
    const [todos, setTodos] = useState([])
    const [title, setTitle] = useState("")

    const handleTodoChange = (e) => {
        setTitle(e.target.value)
    }

    const addTodo = () => {
        setTodos([...todos, {id: uuid(), title: title}]);
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        setTitle("")
    }
    const handleDelete = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id))
    }
    return (
        <>
            <div className="todolist-container">
                <div className="todolist-box">
                    <form action="" onSubmit={handleSubmit}>
                        <input type="text" value={title} onChange={handleTodoChange} placeholder="Add a new todo..." required/>
                        <button type="submit" onClick={addTodo}>Add Todo List</button>
                    </form>
                    <div className="todolist">
                        {todos.map((todo) => (
                            <div className="todo" key={todo.id}>
                                <p>{todo.title}</p>
                                <button onClick={() => handleDelete(todo.id)}>Delete</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
export default TodoList