const FILTERS = [
  "All",
  "Active",
  "Completed",
];

function TodoFilters({
  currentFilter,
  onFilterChange,
}) {
  return (
    <div className="todo-filters">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          className={`filter-btn ${
            currentFilter === filter
              ? "filter-btn--active"
              : ""
          }`}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default TodoFilters;