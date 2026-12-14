import React, { useState } from "react";

const InputArea = (props) => {

    const [inputValue, setInputValue] = useState("");
    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    return (
        <div className="form">
            <input type="text" value={inputValue} onChange={handleInputChange} />
            <button onClick={() => {
                props.onAddItem(inputValue);
                setInputValue("");
            }}>
                <span>Add</span>
            </button>
        </div>
    );
};

export default InputArea;
