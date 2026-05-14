import "./GenreList.css";

type GenreListProps = {
  genres: string[];
  selectedGenre: string;
  onSelect: (genre: string) => void;
};

function GenreList({ genres, selectedGenre, onSelect }: GenreListProps) {
  return (
    <ul className="genre-list">
      {genres.map((genre) => (
        <li key={genre}>
          <button
            className={`genre-list__btn${genre === selectedGenre ? " genre-list__btn--active" : ""}`}
            onClick={() => onSelect(genre)}
          >
            {genre}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default GenreList;
