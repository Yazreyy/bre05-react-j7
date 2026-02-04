export const Reducer = (state, action)  => {
    
    if(action.type === "ADD") {
        return [...state, action.todo];
    }
    
    if(action.type === "DELETE"){
       return state.filter (todo => todo.id !== action.id)
        
    }
    
    if(action.type === "CHECK"){
        return state.map(todo => {
            if(todo.id === action.id){
            if( todo.done === true) {
                return {...todo, done: false} 
                } else {
                return {...todo, done: true}
                }
        }
        return todo;
            
            });
    }
    return state;
}

