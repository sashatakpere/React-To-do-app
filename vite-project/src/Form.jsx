import React, { useState, useEffect } from 'react'

const Form = ({ id, setId, todo, setTodo }) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [dueDate, setDueDate] = useState("")

  // Prefill form values whenever an Edit button sets a valid active ID
  useEffect(() => {
    // Ensure id exists and isn't a blank tracking space
    if (id && String(id).trim() !== "") {
      const taskToEdit = todo.find((task) => String(task.id) === String(id));
      
      // Safety Guard: Only try to set state if the task object was successfully found
      if (taskToEdit) {
        setTitle(taskToEdit.title || "");
        setDescription(taskToEdit.description || "");
        setDueDate(taskToEdit.dueDate || "");
      }
    }
  }, [id, todo]);

  const handleCancel = () => {
    setId(""); // Return to "Add Mode"
    setTitle("");
    setDescription("");
    setDueDate("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Client-side validation: block empty submissions or string inputs containing only spaces
    if (!title.trim() || !description.trim()) {
      alert("Please fill out both the Title and Description fields!");
      return;
    }

    // Check if we are editing an item (making sure id isn't just a blank string/space)
    if (id && String(id).trim() !== "") {
      // FIX: Convert both IDs to strings here too, so Numbers and Strings match flawlessly
      const updatedTodos = todo.map((task) => 
        String(task.id) === String(id) ? { ...task, title: title, description: description, dueDate: dueDate } : task
      );
      setTodo(updatedTodos);
      setId(""); // Clear out edit tracking ID to return safely back to "Add Mode"
    } else {
      // CREATE NEW ITEM LOGIC
      const newTodo = {
        id: Date.now(), // Generate a unique ID using timestamp format
        title: title,
        description: description,
        dueDate: dueDate,
        completed: false
      };
      setTodo([...todo, newTodo]);
    }

    // Reset layout fields to empty placeholders after successful operation submission
    setTitle("");
    setDescription("");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="container d-flex flex-wrap justify-content-center align-items-center gap-3 mb-5">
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
      <input
        type="date"
        className="form-control w-auto"
        aria-label="Due date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      {/* Button color dynamically updates: green for adding, yellow/warning for updating */}
      <button type="submit" className={`btn ${(id && String(id).trim() !== "") ? 'btn-warning' : 'btn-success'}`}>
        {(id && String(id).trim() !== "") ? 'Update Task' : 'Add Task'}
      </button>
      {/* Only shown while editing, so "Add Mode" isn't cluttered with an irrelevant button */}
      {(id && String(id).trim() !== "") && (
        <button type="button" className="btn btn-outline-secondary" onClick={handleCancel}>
          Cancel
        </button>
      )}
    </form>
  )
}

export default Form