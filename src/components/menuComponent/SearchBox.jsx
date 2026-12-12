function SearchBox({ value, onChange }) {
  return (
    <input
      type="text"
      className="search-box"
      placeholder="Search dishes by name..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export default SearchBox;
