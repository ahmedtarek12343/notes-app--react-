import Noteform from "./components/noteform";
import NoteList from "./components/NoteList";

import { useState, useEffect } from "react";
const App = () => {
  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const deleteNote = function (id) {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (confirmDelete) setNotes(notes.filter((note) => note.id !== id));
  };
  
  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-10">
        <span className="mr-4">📝</span>Notes App
      </h2>
      <Noteform notes={notes} setNotes={setNotes} />
      <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
  );
};

export default App;
