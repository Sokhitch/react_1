import { useState } from "react";
import "./Search.scss";

function Search({ setSearchTitle }) {
  // контролируемый инпут
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (inputValue.trim().length > 0) {
      setSearchTitle(inputValue);
    } else {
      alert("The string is empty");
    }
    setInputValue("");
  };

  return (
    <form className="header-form" onSubmit={handleSubmit}>
      <input
        className="header-form__input"
        type="text"
        placeholder="поиск"
        value={inputValue}
        // onChange={(event) => handleChange(event)}
        // изменяем inputValue
        onChange={(event) => setInputValue(event.target.value)}
      />
      <button className="header-form__btn">ПОИСК</button>
    </form>
  );
}

export default Search;
