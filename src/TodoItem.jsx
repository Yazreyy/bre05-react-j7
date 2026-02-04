function TodoItem({todo, dispatch}){
    
    
    return(
        <li className = "todo-item">
        <input type ="checkbox"
        onChange = {() => dispatch ({type : "CHECK" , id : todo.id})} />
        <span className = "task-text">{todo.text}</span>
        <button className ="delete-button" onClick = {() => dispatch ({type :"DELETE" , id : todo.id})}>&times;</button>
        </li>
       
        
        );
}

export default TodoItem