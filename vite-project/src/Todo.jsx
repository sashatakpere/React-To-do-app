import React from 'react'

const Todo = ({ todo, deletetodo, setId }) => {
  return (
    <>
      <div className="container text-center my-5">
        <table className="table table-dark table-striped align-middle">
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th scope="col">Description</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          {/* Corrected: One single tbody wrapper placed completely outside the iteration scope */}
          <tbody>
            {
              todo.map((item) => {
                return (
                  // Corrected: Moved unique key tracking string mapping straight to structural tr wrapper 
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>{item.description}</td>
                    <td>
                      <button onClick={() => setId(item.id)} className='btn btn-warning mx-2'>Edit</button>
                      <button onClick={() => deletetodo(item.id)} className='btn btn-danger mx-2'>Delete</button>
                    </td>
                  </tr>
                )
              })
            }
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Todo