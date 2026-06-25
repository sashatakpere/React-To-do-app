import React, { useState, useEffect } from 'react'

const Form = ({ id, setId, todo, setTodo }) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  // Prefill form values whenever an Edit button sets a valid active ID
  useEffect(() => {
    if (id) {
      const taskToEdit = todo.filter((task) => task.id === id);
      if (taskToEdit.length > 0) {
        setTitle(taskToEdit[0].title);
        setDescription(taskToEdit[0].description);
      }
    }
  }, [id, todo])

  const handleSubmit = (e) => {
    e.preventDefault();

    // Client-side validation: block empty submissions or string inputs containing only spaces
    if (!title.trim() || !description.trim()) {
      alert("Please fill out both the Title and Description fields!");
      return;
    }

    if (id) {
      // UPDATE MATCHING ITEM LOGIC
      const updatedTodos = todo.map((task) => 
        task.id === id ? { ...task, title: title, description: description } : task
      );
      setTodo(updatedTodos);
      setId(""); // Clear out edit tracking ID to return safely back to "Add Mode"
    } else {
      // CREATE NEW ITEM LOGIC
      const newTodo = {
        id: Date.now(), // Generate a unique ID using timestamp format
        title: title,
        description: description
      };
      setTodo([...todo, newTodo]);
    }

    // Reset layout fields to empty placeholders after successful operation submission
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="container text-center my-5 d-flex justify-content-center align-items-center gap-3">
      <input 
        type="text" 
        className="form-control w-25" 
        placeholder="Enter your task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input 
        type="text" 
        className="form-control w-25" 
        placeholder="Enter description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit" className={`btn ${id ? 'btn-warning' : 'btn-success'}`}>
        {id ? 'Update Task' : 'Add Task'}
      </button>
    </form>
  )
}

export default Form