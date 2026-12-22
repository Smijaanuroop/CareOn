function HomeSearchBar({ value, onChange, onSubmit }) {
  return (
    <form
      className="ai-search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor="ai-search-input" className="ai-search-label">
        Describe symptoms
      </label>
      <span className="ai-search-icon">🔍</span>
      <input
        id="ai-search-input"
        className="ai-search-input"
        type="search"
        placeholder='Describe symptoms, Ex. "fever and sore throat"...'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
      />
      <button type="submit" className="ai-search-btn">✨</button>
    </form>
  );
}

export default HomeSearchBar;