import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [notes, setNotes] = useState([]);

  return (
    <div>
      <Header />
      <CreateArea
        onAdd={(newNote) => {
          setNotes((prevNotes) => [...prevNotes, newNote]);
        }}
      />
      {notes.map((note) => (
        <Note
          key={note.id}
          title={note.title}
          content={note.content}
          onDelete={() => {
            setNotes((prevNotes) => prevNotes.filter((n) => n.id !== note.id));
          }}
        />
      ))}
      <Footer />
    </div>
  );
}

export default App;
