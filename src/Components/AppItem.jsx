
const AppItem = ({ todoName, todoDate, onDelete }) => {
  // format date (if it's an ISO-like string)
  let dateLabel = todoDate;
  try {
    dateLabel = new Date(todoDate).toLocaleDateString();
  } catch (e) {}

  return (
    <div className="todo-row">
      <div>
        <p className="task-name">{todoName}</p>
      </div>

      <div>
        <p className="task-date">{dateLabel}</p>
      </div>

      <div>
        <button className="btn-remove" onClick={onDelete}>Remove</button>
      </div>
    </div>
  );
};

export default AppItem;
