import { useEffect, useState } from "react";
import "./App.css";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";

function App() {
  // cоздали хранилище данных (стейт/состояние) по фильмам (массив) movies. И функцию изменения данных хранилища setMovies
  const [movies, setMovies] = useState([]);
  const [searchTitle, setSearchTitle] = useState("Venom");
  const [isLoading, setIsLoading] = useState(true);
  const [currentFilter, setCurrentFilter] = useState("all");

  const url =
    currentFilter === "all"
      ? `http://www.omdbapi.com/?apikey=fcfba10c&s=${searchTitle
          .toLowerCase()
          .trim()}`
      : `http://www.omdbapi.com/?apikey=fcfba10c&s=${searchTitle
          .toLowerCase()
          .trim()}&type=${currentFilter}`;

  useEffect(() => {
    setIsLoading(true);
    // делаем запрос на сервер
    fetch(url)
      // получаем ответ от сервера в формате json
      .then((response) => response.json())
      // делаем запись полученных данных в хранилище (movies)
      .then((data) => {
        setMovies(data.Search);
        setIsLoading(false);
      });
  }, [searchTitle, currentFilter]);
  // [] - массив зависимостей. В нём указываем переменные. при изменении которых отправится новый запрос на сервер

  // useEffect(() => {
  //   fetch("http://www.omdbapi.com/?apikey=fcfba10c&s=matrix")
  //     .then((response) => response.json())
  //     .then((data) => setMovies([...movies, data.Search]));
  // }, []);

  console.log(movies);
  return (
    <div className="content">
      <Header
        setSearchTitle={setSearchTitle}
        setCurrentFilter={setCurrentFilter}
      />
      <Main movies={movies} searchTitle={searchTitle} isLoading={isLoading} />
      <Footer />
    </div>
  );
}

export default App;
