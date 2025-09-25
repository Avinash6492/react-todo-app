import React from "react";
import AppItem from "./AppItem";

const TodoItems = ({ items, onDeleteItem }) => {
  return (
    <div className="todo-list">
      {items.length === 0 ? (
        <p className="empty">No tasks — enjoy your day 🎉</p>
      ) : (
        items.map((item) => (
          <AppItem
            key={item.id}
            todoName={item.name}
            todoDate={item.dueDate}
            onDelete={() => onDeleteItem(item.id)}
          />
        ))
      )}
    </div>
  );
};

export default TodoItems;
