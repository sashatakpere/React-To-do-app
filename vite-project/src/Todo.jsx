import React from 'react'

const Todo = ({ todo, deletetodo, setId, toggleComplete }) => {
  if (todo.length === 0) {
    return (
      <div className="container mb-5">
        <p className="font-display fst-italic text-secondary-emphasis">Your log is empty — add your first goal above.</p>
      </div>
    )
  }

  return (
    <div className="container mb-5">
      <div className="list-group log-rail">
        {
          todo.map((item, index) => {
            return (
              <div className={`list-group-item d-flex flex-wrap justify-content-between align-items-start gap-2 py-3 ${item.completed ? 'log-item-done' : ''}`} key={item.id}>
                <div className="d-flex gap-3">
                  <input
                    type="checkbox"
                    className="form-check-input mt-2 flex-shrink-0"
                    checked={!!item.completed}
                    onChange={() => toggleComplete(item.id)}
                    aria-label={`Mark "${item.title}" as ${item.completed ? 'not done' : 'done'}`}
                  />
                  <div>
                    <span className="font-mono text-secondary-emphasis small d-block mb-1">{String(index + 1).padStart(2, '0')}</span>
                    <h3 className={`font-display fs-5 mb-1 ${item.completed ? 'text-decoration-line-through text-secondary-emphasis' : ''}`}>{item.title}</h3>
                    <p className={`mb-0 ${item.completed ? 'text-decoration-line-through text-secondary-emphasis opacity-75' : 'text-secondary-emphasis'}`}>{item.description}</p>
                  </div>
                </div>
                <div className="d-flex gap-2">
                  <button onClick={() => setId(item.id)} className="btn btn-sm btn-outline-warning">Edit</button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete "${item.title}"? This can't be undone.`)) {
                        deletetodo(item.id);
                      }
                    }}
                    className="btn btn-sm btn-outline-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default Todo