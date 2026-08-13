function Suggestions({ suggestions }) {
  return (
    <div className="suggestions">
      <h2>AI Suggestions</h2>

      <ul>
        {suggestions.map((suggestion, index) => (
          <li key={index}>
            {suggestion}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Suggestions;