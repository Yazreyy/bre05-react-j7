import './App.css'
import {Reducer} from './listReducer'
import {useReducer} from 'react'
import TodoList from "./TodoList"
import TodoForm from "./TodoForm"

function App() {
  const [todos, dispatch] = useReducer(Reducer, [
     { id: 1, text: "Coder le design dark mode", done: false },
     { id: 2, text: "Préparer le café", done: false },
     { id: 3, text: "Dominer le monde (ou presque)", done: false }]);

  return (
    <div>
    <h1>Ma ToDo List</h1>
    <TodoForm dispatch = {dispatch}/>
    <TodoList todos = {todos} dispatch = {dispatch}/>
    </div>
  );
}

export default App