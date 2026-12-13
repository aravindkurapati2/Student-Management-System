import "./SearchBar.css";

function SearchBar({ searchTerm, onSearchChange, onClear, totalCount, matchCount }) {
  const isSearching = searchTerm.trim().length > 0;

  return (
    <div className="search-bar">
      <div className="search-input-group">
        <label htmlFor="student-search" className="search-label">
          Search Students
        </label>
        <div className="search-controls">
          <div className="search-input-wrapper">
            <svg
              className="search-icon"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              id="student-search"
              type="text"
              className="search-input"
              placeholder="Search by Student ID or Name..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="clear-button"
            onClick={onClear}
            disabled={!searchTerm}
          >
            Clear
          </button>
        </div>
      </div>

      {isSearching && (
        <div className="search-summary">
          <span className="search-summary-pill">
            Showing {matchCount} of {totalCount} student(s)
          </span>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
