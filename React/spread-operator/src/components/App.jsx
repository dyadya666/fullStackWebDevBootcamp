import React, { useState } from "react";
import List from "./List";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [items, setItems] = useState([]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleAddItem = () => {
    if (inputValue.trim() !== "") {
      setItems([...items, inputValue]);
      setInputValue("");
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
      <div className="form">
        <input type="text" value={inputValue} onChange={handleInputChange} />
        <button onClick={handleAddItem}>
          <span>Add</span>
        </button>
      </div>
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
