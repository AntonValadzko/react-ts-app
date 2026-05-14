import { useState } from "react";
import "./SearchForm.css";

type SearchFormProps = {
  initialQuery: string;
  onSearch: (query: string) => void;
};

function SearchForm({ initialQuery, onSearch }: SearchFormProps) {
  const [query, setQuery] = useState(initialQuery);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") onSearch(query);
  };

  return (
    <div className="search-form">
      <input
        className="search-form__input"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What do you want to watch?"
      />
      <button className="search-form__btn" onClick={() => onSearch(query)}>
        Search
      </button>
    </div>
  );
}

export default SearchForm;
