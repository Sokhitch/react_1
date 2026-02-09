import Movie from "../Movie/Movie";
import "./Movies.scss";

function Movies({ movies, searchTitle }) {
  return (
    <section className="movies">
      <div className="container">
        <h1 className="movies__title">
          Результаты <span className="movies__title-part">{searchTitle}</span>
        </h1>
        <div className="movies-card__wrap">
          {movies ? (
            movies.map((element, index) => {
              return (
                <Movie
                  key={index}
                  Title={element.Title}
                  Year={element.Year}
                  imdbID={element.imdbID}
                  Type={element.Type}
                  Poster={element.Poster}
                />
              );
            })
          ) : (
            <h2>Nothing found</h2>
          )}
        </div>
      </div>
    </section>
  );
}

export default Movies;
