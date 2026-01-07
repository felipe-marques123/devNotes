import { generateId } from "../utils/generateId";
import { getNotes, saveNotes } from "../utils/localStorage";

// Função para pesquisar nota
export const searchNote = (e, notes, setSearchNotes) => {
  const searchInput = e.target.value.toLowerCase();

  if (!searchInput) {
    setSearchNotes(notes);
    return;
  }

  const searchedNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchInput)
  );

  setSearchNotes(searchedNotes);
};

// Função para criar uma nota
export const createNote = async (e, title, setNotes, setTitle) => {
  e.preventDefault();

  const note = {
    id: `${generateId()}`,
    title: title,
    fixed: false,
  };

  const currentNotes = getNotes();
  const updatedNotes = [...currentNotes, note];

  saveNotes(updatedNotes);
  setNotes(updatedNotes);
  setTitle("");
};

// Função de duplicar notas
export const duplicateNote = async (title, setNotes) => {
  const note = {
    id: `${generateId()}`,
    title: title,
    fixed: false,
  };

  const currentNotes = getNotes();
  const updatedNotes = [...currentNotes, note];

  saveNotes(updatedNotes);
  setNotes(updatedNotes);
};

// Função para deletar nota
export const deleteNote = async (setNotes, id) => {
  const currentNotes = getNotes();
  const updatedNotes = currentNotes.filter((item) => item.id !== id);

  saveNotes(updatedNotes);
  setNotes(updatedNotes);
};

// Função para fixar nota
export const fixNote = async (setNotes, fixed, id) => {
  const fixedChange = !fixed;
  const currentNotes = getNotes();
  const updatedNotes = currentNotes.map((item) =>
    item.id === id ? { ...item, fixed: fixedChange } : item
  );

  saveNotes(updatedNotes);
  setNotes(updatedNotes);
};

// Função para editar notas
export const changeNote = async (setNotes, title, id) => {
  const currentNotes = getNotes();
  const updatedNotes = currentNotes.map((item) =>
    item.id === id ? { ...item, title } : item
  );

  saveNotes(updatedNotes);
  setNotes(updatedNotes);
};
