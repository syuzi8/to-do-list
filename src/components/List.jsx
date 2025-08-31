import { ToDoItem } from "./ToDoItem"

export const List = ({items, onDelete, onToggle}) => {
    console.log(items)
   return <>
        <div className="list">
            {
                items.map((todo) => <ToDoItem 
                    key = {todo.id} 
                    todo={todo}
                    onDelete = {onDelete}  
                    onToggle = {onToggle}  
                />)
            }
        </div>
    </>
}