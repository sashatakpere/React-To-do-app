import React from 'react'

// Parses a "YYYY-MM-DD" string (from <input type="date">) as a local calendar date,
// avoiding the off-by-one-day issue that `new Date("YYYY-MM-DD")` has in negative UTC offsets
const parseLocalDate = (dateStr) => {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const formatDueDate = (dateStr) => {
  return parseLocalDate(dateStr).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

// Returns 'overdue', 'today', or null. Completed tasks never show as overdue.
const getDueStatus = (item) => {
  if (!item.dueDate || item.completed) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = parseLocalDate(item.dueDate);
  due.setHours(0, 0, 0, 0);
  if (due < today) return 'overdue';
  if (due.getTime() === today.getTime()) return 'today';
  return null;
};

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
                    {item.dueDate && (
                      <div className="d-flex align-items-center gap-2 mb-1">
                        {getDueStatus(item) === 'overdue' && (
                          <span className="badge text-bg-danger font-mono">Overdue</span>
                        )}
                        {getDueStatus(item) === 'today' && (
                          <span className="badge text-bg-warning font-mono">Due today</span>
                        )}
                        <span className="font-mono text-secondary-emphasis small">{formatDueDate(item.dueDate)}</span>
                      </div>
                    )}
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