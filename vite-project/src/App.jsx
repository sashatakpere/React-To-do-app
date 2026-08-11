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
        description: 'Go to gym at 6:00 am',
        completed: false,
        dueDate: ""
      },
      {
        id: 2,
        title: "Go to market",
        description: "Go to market at 8:00 am",
        completed: false,
        dueDate: ""
      },
      {
        id: 3,
        title: 'Go to doctor',
        description: 'Go to doctor at 10:00 am',
        completed: false,
        dueDate: ""
      }
    ];
  });

  // CRUCIAL: Initialized as a completely empty string to start in "Add Mode"
  const [id, setId] = useState("")

  // Automatically update localStorage whenever your todo array changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todo));
  }, [todo]);

  const deletetodo = (deleteId) => {
    setTodo(todo.filter((task) => task.id !== deleteId))

    // If the task being deleted is the one currently open in the edit form,
    // reset the form back to "Add Mode" so it doesn't show stale data
    if (String(deleteId) === String(id)) {
      setId("")
    }
  }

  const toggleComplete = (toggleId) => {
    setTodo(todo.map((task) =>
      task.id === toggleId ? { ...task, completed: !task.completed } : task
    ))
  }

  // Display-only ordering: tasks with a due date come first (soonest due date first),
  // tasks without one are pushed to the end. The underlying `todo` state (and what's
  // saved to localStorage) keeps its original insertion order — only this derived
  // copy, passed to <Todo>, is sorted.
  const sortedTodo = [...todo].sort((a, b) => {
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    if (a.dueDate && !b.dueDate) return -1;
    if (!a.dueDate && b.dueDate) return 1;
    return 0;
  });

  return (
    <>
      <div className='container py-5'>
        <header className='text-center mb-5'>
          <p className='font-mono tracking-wide text-uppercase text-primary small mb-1'>Today's Log</p>
          <h1 className='font-display fw-semibold'>Daily Goals Manager</h1>
          <p className='font-mono text-secondary-emphasis small mt-2'>{todo.filter((task) => task.completed).length} of {todo.length} done</p>
        </header>
        <Form 
          id={id}
          setId={setId}
          todo={todo} 
          setTodo={setTodo} 
        />
        <Todo todo={sortedTodo} deletetodo={deletetodo} setId={setId} toggleComplete={toggleComplete} />
      </div>
    </>
  )
}

export default App