import React, { useState } from "react";
import AppName from "./Components/AppName";
import "./App.css";
import AppInput from "./Components/AppInput";
import TodoItems from "./Components/TodoItems";

const App = () => {
  const initial = [
   
  ];

  const [items, setItems] = useState(initial);

  const handleNewItem = (itemName, itemDueDate) => {
    if (!itemName || !itemDueDate) return;
    const newItem = { id: Date.now(), name: itemName, dueDate: itemDueDate };
    setItems(prev => [newItem, ...prev]); // newest first
  };

  const handleDeleteItem = (id) => {
    setItems(prev => prev.filter(it => it.id !== id));
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <AppName appName="TODO APP" />
      </header>

      <main className="todo-container">
        <AppInput onNewItem={handleNewItem} />
        <TodoItems items={items} onDeleteItem={handleDeleteItem} />
      </main>
    </div>
  );
};

export default App;
