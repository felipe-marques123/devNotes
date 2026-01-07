import { FaPlus } from "react-icons/fa6";
import { useContext } from "react";
import { NotesContext } from "../contexts/NotesContext";

import "./CreateNote.css";

function CreateNote() {
  const { title, setTitle, handleSubmit } = useContext(NotesContext);

  return (
    <form id="create-note" onSubmit={(e) => handleSubmit(e, title)}>
      <input
        type="text"
        id="create-input"
        placeholder="O que deseja anotar?"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <button id="create-note-button">
        <FaPlus />
      </button>
    </form>
  );
}

export default CreateNote;
