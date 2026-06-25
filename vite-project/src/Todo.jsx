import React from 'react'

const Todo = ({ todo, deletetodo, setId }) => {
  return (
    <>
      <div className="container text-center my-5">

        <table className="table table-dark">
          <thead>
            <tr>

              <th scope="col">Title</th>
              <th scope="col">Description</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>


          {
            todo.map((item) => {
              return (
                <>
                  <tbody key={item.id}>
                    <tr>

                      <td>{item.title}</td>
                      <td>{item.description}</td>
                      <td>
                        <button onClick={() => setId(item.id)} className='btn btn-warning mx-2'>Edit</button>
                        <button onClick={() => deletetodo(item.id)} className='btn btn-danger mx-2'>Delete</button>
                      </td>
                    </tr>
                  </tbody>
                </>
              )
            })
          }
 

</table>
      </div>
    </>
  )
}

export default Todo