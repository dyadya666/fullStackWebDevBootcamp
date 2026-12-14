import React from "react";

const List = (props) => {
    return (
        <div onClick={() => props.onChecked(props.index)}>
            <li>
                {props.text}
            </li>
        </div>
    );
}

export default List;