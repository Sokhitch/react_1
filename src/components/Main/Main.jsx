import "./Main.scss";
import Movies from "../Movies/Movies";
import Preloader from "../Preloader/Preloader";
function Main({ movies, searchTitle, isLoading }) {
  return (
    <main>
      {isLoading ? (
        <Preloader />
      ) : (
        <Movies movies={movies} searchTitle={searchTitle} />
      )}
    </main>
  );
}

export default Main;
