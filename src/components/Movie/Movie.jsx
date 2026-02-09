import "./Movie.scss";

function Movie({ Title, Type, Poster, Year }) {
  return (
    <article className="movies-card">
      <img
        className="movies-card__red movies__picture"
        src={Poster}
        alt={Title}
      />
      <p className="movies-card__text">{Title}</p>
      <p className="">{Year}</p>
      <p className="">{Type}</p>
    </article>
  );
}

export default Movie;
