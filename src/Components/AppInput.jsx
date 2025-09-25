import React, { useState } from "react";

const AppInput = ({ onNewItem }) => {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleAdd = () => {
    if (!todoName.trim() || !dueDate) {
      alert("Please enter both task name and due date.");
      return;
    }
    onNewItem(todoName.trim(), dueDate);
    setTodoName("");
    setDueDate("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="input-area">
      <input
        className="input-text"
        type="text"
        placeholder="Enter task"
        value={todoName}
        onChange={(e) => setTodoName(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <input
        className="input-date"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <button className="btn-add" onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AppInput;
