import "./Filter.scss";

function Filter({ setCurrentFilter }) {
  return (
    <nav className="header__navigation">
      <ul className="header-nav__list">
        <li className="header-nav__item">
          <input
            onClick={() => {
              setCurrentFilter("all");
            }}
            className="header-nav__input"
            name="filter"
            type="radio"
            id="radio-1"
          />
          <label htmlFor="radio-1">Все</label>
        </li>
        <li className="header-nav__item">
          <input
            onClick={() => {
              setCurrentFilter("movie");
            }}
            className="header-nav__input"
            name="filter"
            type="radio"
            id="radio-2"
          />
          <label htmlFor="radio-2">фильмы</label>
        </li>
        <li className="header-nav__item">
          <input
            onClick={() => {
              setCurrentFilter("series");
            }}
            className="header-nav__input"
            name="filter"
            type="radio"
            id="radio-3"
          />
          <label htmlFor="radio-3">сериалы</label>
        </li>
      </ul>
    </nav>
  );
}

export default Filter;
