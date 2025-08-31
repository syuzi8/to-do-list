import { useState } from "react"
import { AddToDo } from "./AddToDo"
import { List } from "./List"
import { ToDoFilter } from "./ToDoFilter"

export const ToDoList = () => {
    const [todos, setTodos] = useState( [
        {id: 101, text: "Read a book", completed: false},
        {id: 102, text: "Do workout", completed: true},
        {id: 103, text: "Listen to music", completed: false}
    ])

    const [filter, setFilter] = useState("all")

    const handleAdd = text => {
        setTodos([...todos, {text, completed: false, id: Date.now()}])
    }

    const handleDelete = (id) => {
        setTodos(todos.filter(todo => todo.id !== id))
    }

    const handleToggle = id => {
        setTodos(todos.map(todo => 
                todo.id == id ? {...todo, completed: !todo.completed} : todo 
            ))
    }

    const filteredTodos = todos.filter(todo => {
        if (filter == "active") return !todo.completed
        if (filter == "completed") return todo.completed
        return true
    })

    return <>
        <AddToDo
            onAdd = {handleAdd}
        />
        <ToDoFilter activeFilter = {filter} onChange = {setFilter} />
        <List 
            items = {filteredTodos}   
            onDelete = {handleDelete} 
            onToggle = {handleToggle}
        />
    </>
}