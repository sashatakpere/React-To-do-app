import React, { useEffect, useState } from 'react'

const Form = ({ todo, setTodo, id, setId }) => { 
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault(); 
        
        if (!title || !description) {
            alert("Please fill in both fields!");
            return;
        }

        if (id) {
            // EDIT MODE: Update the existing item matching the active id
            const updatedTodos = todo.map((task) => 
                task.id === id ? { ...task, title: title, description: description } : task
            );
            setTodo(updatedTodos);
            setId(''); // Crucial: Reset the active ID back to empty string so we exit edit mode
        } else {
            // ADD MODE: Create a new task object
            const newTodo = {
                id: Math.random(), 
                title: title,
                description: description
            };
            setTodo([...todo, newTodo]);
        }

        // Clear the input fields after submission
        setTitle('');
        setDescription('');
    }

    useEffect(() => {
        if (id) {
            const taskToEdit = todo.filter((task) => task.id === id);
            // Optional check to make sure task exists before grabbing index 0
            if(taskToEdit.length > 0) {
                setTitle(taskToEdit[0].title);
                setDescription(taskToEdit[0].description);
            }
        }
    }, [id])
    
    return (
        /* FIXED: Passed handleSubmit into the handler */
        <form onSubmit={handleSubmit}> 
            <div className="container my-5 text-center d-flex justify-content-center align-items-center">
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mx-2 form-control-sm"
                    type="text" 
                    placeholder='Enter your task' 
                />
                <input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mx-2 form-control-sm" 
                    type="text" 
                    placeholder='Enter description' 
                />

                {/* UX bonus: Button text changes based on mode */}
                <button type="submit" className='btn btn-warning'>
                    {id ? 'Update Task' : 'Add Task'}
                </button>
            </div>
        </form>
    )
}

export default Form