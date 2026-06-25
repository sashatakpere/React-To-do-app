import React, { useState } from 'react' // Added { useState } here
import Form from './Form'
import Todo from './Todo'

const App = () => {
  const [todo, setTodo] = useState([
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
  ])

  const [id, setId] = useState(" ")

  const deletetodo = (id) => {
    setTodo(todo.filter((task) => task.id !== id))
  }

  return (
    <>
      <div className='container'>
        <h1 className='text-center my-5'>Daily Goals</h1>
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