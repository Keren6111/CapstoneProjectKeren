import { Search, X } from "lucide-react";

function SearchBar({ search, setSearch }) {
  return (
    <div className="search-box">
      <Search size={18} />

      <input
        id="search-input"
        className="search-input"
        type="text"
        placeholder="Search the collection..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {search && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => setSearch("")}
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
