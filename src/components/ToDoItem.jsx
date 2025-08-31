export const ToDoItem = ({todo, onDelete, onToggle}) => {
    return <>
        <div className={todo.completed ? "done" : ""}>
            <p>{todo.text}</p>
            <button onClick={() => onDelete(todo.id)}>delete</button>
            <button onClick={() => onToggle(todo.id)}>{todo.completed ? "cancel" : "complete"}</button>
        </div>
    </>
}