export const ToDoFilter = ({ activeFilter, onChange }) => {
    const filters = ["all", "active", "completed"]
  
    return (
      <div>
        <h2>To do filter</h2>
        {filters.map(f => (
          <button key={f} onClick={() => onChange(f)}  className={`filter-button ${activeFilter === f ? "active" : ""}`}>
            {f}
          </button>
        ))}
      </div>
    )
  }
  