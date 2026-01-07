import { useContext } from "react";

import NavBar from "./components/NavBar";
import CreateNote from "./components/CreateNote";
import NoteComponent from "./components/NoteComponent";

import { NotesContext } from "./contexts/NotesContext";

import "./App.css";

function App() {
  const { searchNotes } = useContext(NotesContext);

  return (
    <>
      <NavBar />
      <div id="container">
        <CreateNote />
        <div id="notes-area">
          {searchNotes &&
            searchNotes.map((note) => (
              <NoteComponent
                key={note.id}
                className={!note.fixed ? "note" : "note fixed"}
                id={note.id}
                title={note.title}
                fixed={note.fixed}
              />
            ))}
        </div>
      </div>
    </>
  );
}

export default App;
