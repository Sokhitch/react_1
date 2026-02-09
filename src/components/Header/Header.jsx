import "./Header.scss";
import Filter from "../Filter/Filter";
import Search from "../Search/Search";

function Header({ setSearchTitle, setCurrentFilter }) {
  return (
    <header className="header">
      <div className="header__wrap">
        <h2 className="header__title">Фильмы проекта</h2>
        <h3 className="header__hero">So'kha</h3>
      </div>
      <div className="container">
        <Search setSearchTitle={setSearchTitle} />
        <div className="header-form__line"></div>
        <Filter setCurrentFilter={setCurrentFilter} />
      </div>
    </header>
  );
}

export default Header;
