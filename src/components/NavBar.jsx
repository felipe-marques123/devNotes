import { FaDownload } from "react-icons/fa6";
import { useContext } from "react";
import { NotesContext } from "../contexts/NotesContext";

import SearchForm from "./SearchForm";

import "./NavBar.css";

function NavBar() {
  const { notes, handleSearch } = useContext(NotesContext);

  const exportData = () => {
    const headers = ["ID", "Título", "Fixado"];

    const rows = notes.map((item) => [
      item.id,
      `"${item.title}"`,
      item.fixed ? "Sim" : "Não",
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "devnotes.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <nav>
      <h1>DevNotes</h1>
      <SearchForm handleSearch={handleSearch} />
      <button id="download-csv" onClick={() => exportData()}>
        Exportar CSV
        <FaDownload />
      </button>
    </nav>
  );
}

export default NavBar;
