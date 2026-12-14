import React from "react";

function CreateArea({ onAdd }) {
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const newNote = {
            id: Date.now(),
            title: e.target.title.value,
            content: e.target.content.value
          };
          onAdd(newNote);
          e.target.reset();
        }}
      >
        <input name="title" placeholder="Title" />
        <textarea name="content" placeholder="Take a note..." rows="3" />
        <button>Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
