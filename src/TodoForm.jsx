function TodoForm({dispatch}){
    
    function handleSubmit(event){
        event.preventDefault();
        const text = event.target.task.value;
        dispatch({type : "ADD" , todo: {id : 1 , text : text }});
}


    
    
    return(
        <div className="todo-container">
        <form className="todo-form" onSubmit={handleSubmit}>
        <input type="text" name="task" placeholder="Nouvelle tâche..." required/>
        <button type="submit">Ajouter</button>
        </form>
        </div>
        )
}

export default TodoForm;