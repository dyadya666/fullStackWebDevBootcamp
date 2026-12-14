import React, { useState } from "react";
import List from "./List";
import InputArea from "./InputArea";

function App() {
  const [items, setItems] = useState([]);

  const handleAddItem = (inputValue) => {
    if (inputValue.trim() !== "") {
      setItems([...items, inputValue]);
    }
  };

  const deleteItem = (itemIndex) => {
    setItems((prevItems) => prevItems.filter((_, index) => index !== itemIndex));
  };

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <InputArea
        onAddItem={handleAddItem}
      />
      <div>
        <ul>
          {items.map((item, index) => (
            <List
              key={index}
              index={index}
              text={item}
              onChecked={deleteItem}
            />
            ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
