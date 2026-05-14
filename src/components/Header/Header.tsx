import "./Header.css";

function Header() {
  return (
    <header className="header">
      <span className="header__logo">
        <span className="header__logo-main">netflix</span>roulette
      </span>
      <button className="header__add-btn">+ Add Movie</button>
    </header>
  );
}

export default Header;
