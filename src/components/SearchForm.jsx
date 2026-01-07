import { FaMagnifyingGlass } from "react-icons/fa6";

import './SearchForm.css';

function SearchForm({ handleSearch }) {
  return (
    <div id="search-form">
      <div className="icon-area">
        <FaMagnifyingGlass />
      </div>
      <input type="text" id="search-input" placeholder="Busque por uma nota..." onChange={(e) => handleSearch(e)}></input>
    </div>
  )
}

export default SearchForm