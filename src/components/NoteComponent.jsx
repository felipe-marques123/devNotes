import { useState } from "react";
import { FaMapPin } from "react-icons/fa6";
import { FaX } from "react-icons/fa6";
import { FaFileMedical } from "react-icons/fa6";
import { useContext } from "react";
import { NotesContext } from "../contexts/NotesContext";

import "./NoteComponent.css";

function NoteComponent({ className, id, title, fixed }) {
  const [editTitle, setEditTitle] = useState("");
  const { handleFixed, handleDelete, handleDuplicate, handleChange } =
    useContext(NotesContext);

  return (
    <div className={className}>
      <textarea
        placeholder="Adicione algum texto..."
        value={!editTitle ? title : editTitle}
        onChange={(e) => {
          setEditTitle(e.target.value);
          handleChange(id, editTitle);
        }}
      ></textarea>
      <button className="fix" onClick={() => handleFixed(id, fixed)}>
        <FaMapPin />
      </button>
      <div className="overlay-actions">
        <button className="remove" onClick={() => handleDelete(id)}>
          <FaX />
        </button>
        <button className="duplicate" onClick={() => handleDuplicate(title)}>
          <FaFileMedical />
        </button>
      </div>
    </div>
  );
}

export default NoteComponent;
