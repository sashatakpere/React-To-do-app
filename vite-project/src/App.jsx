import React, { useState, useEffect } from 'react'
import Form from './Form'
import Todo from './Todo'

const App = () => {
  // Read saved data from localStorage on load; default to empty array if nothing exists
  const [todo, setTodo] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    
    // If there are saved todos in the browser, parse and use them
    if (savedTodos) {
      return JSON.parse(savedTodos);
    }
    
    // Default initial tasks if the user opens the app for the first time
    return [
      {
        id: 1,
        title: 'Go to gym',
        description: 'Go to gym at 6:00 am'
      },
      {
        id: 2,
        title: "Go to market",
        description: "Go to market at 8:00 am"
      },
      {
        id: 3,
        title: 'Go to doctor',
        description: 'Go to doctor at 10:00 am'
      }
    ];
  });

  // CRUCIAL: Initialized as a completely empty string to start in "Add Mode"
  const [id, setId] = useState("")

  // Automatically update localStorage whenever your todo array changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todo));
  }, [todo]);

  const deletetodo = (id) => {
    setTodo(todo.filter((task) => task.id !== id))
  }

  return (
    <>
      <div className='container'>
        <h1 className='text-center my-5 text-white'>Daily Goals Manager</h1>
        <Form 
          id={id}
          setId={setId}
          todo={todo} 
          setTodo={setTodo} 
        />
        <Todo todo={todo} deletetodo={deletetodo} setId={setId} />
      </div>
    </>
  )
}

export default App