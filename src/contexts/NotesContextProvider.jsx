import { useState, useEffect } from "react";
import { NotesContext } from "./NotesContext";
import * as notesHandlers from "./notesHandlers";
import { getNotes } from "../utils/localStorage";

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [searchNotes, setSearchNotes] = useState(null);
  const [title, setTitle] = useState("");

  const handleSearch = (e) => {
    notesHandlers.searchNote(e, notes, setSearchNotes);
  };

  useEffect(() => {
    setSearchNotes(notes);
  }, [notes]);

  // GET
  useEffect(() => {
    const fetchUrl = async () => {
      try {
        const notes = getNotes();

        setNotes(notes);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUrl();
  }, []);

  // POST
  const handleSubmit = async (e, title) => {
    notesHandlers.createNote(e, title, setNotes, setTitle);
  };

  // Duplicate
  const handleDuplicate = async (title) => {
    notesHandlers.duplicateNote(title, setNotes);
  };

  // DELETE
  const handleDelete = async (id) => {
    notesHandlers.deleteNote(setNotes, id);
  };

  // PATCH
  const handleFixed = async (id, fixed) => {
    notesHandlers.fixNote(setNotes, fixed, id);
  };

  const handleChange = async (id, title) => {
    notesHandlers.changeNote(setNotes, title, id);
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        setNotes,
        searchNotes,
        setSearchNotes,
        title,
        setTitle,
        handleSearch,
        handleSubmit,
        handleDuplicate,
        handleDelete,
        handleFixed,
        handleChange,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};
