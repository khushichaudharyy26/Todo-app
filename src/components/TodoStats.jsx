function TodoStats({
  total,
  completed,
  pending,
}) {
  return (
    <div className="todo-stats">
      <div className="stat">
        <span className="stat__value">
          {total}
        </span>

        <span className="stat__label">
          Total
        </span>
      </div>

      <div className="stat">
        <span className="stat__value">
          {pending}
        </span>

        <span className="stat__label">
          Pending
        </span>
      </div>

      <div className="stat">
        <span className="stat__value">
          {completed}
        </span>

        <span className="stat__label">
          Completed
        </span>
      </div>
    </div>
  );
}

export default TodoStats;