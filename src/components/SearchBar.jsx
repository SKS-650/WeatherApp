// src/components/SearchBar.jsx
function SearchBar({ value, onChange, onSearch }) {

  function handleKeyDown(e) {
    if (e.key === 'Enter') onSearch();
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Enter city name..."
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={onSearch}>Search 🔍</button>
    </div>
  );
}

export default SearchBar;