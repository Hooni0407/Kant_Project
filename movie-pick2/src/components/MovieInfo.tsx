import type { Movie } from "../types";
import { formatRunningTime, getAverageRating } from "../utils/movie";

type MovieInfoProps = {
  movie: Movie;
};

// 영화 포스터 + 기본 정보
export default function MovieInfo({ movie }: MovieInfoProps) {
  const year = movie.releaseDate.slice(0, 4); // "2019-04-24" → "2019"

  return (
    <section id="info" className="movie-info">
      <div
        className="poster"
        style={{ backgroundImage: `url(${movie.posterUrl})` }}
      >
        <span className="poster-title">{movie.title}</span>
      </div>

      <div className="info-text">
        <div className="badges">
          <span className="badge badge-age">{movie.ageRating}</span>
          <span className="badge badge-status">{movie.status}</span>
        </div>
        <h2 className="movie-title">{movie.title}</h2>
        <p className="meta">
          {year} · {movie.genres.join(", ")} ·{" "}
          {formatRunningTime(movie.runningTime)}
        </p>
        <p className="director">감독 {movie.director}</p>
        <p className="rating">
          <span className="rating-score">
            ★ {getAverageRating(movie.reviews)}
          </span>
          <span className="rating-sub">
            {" "}
            / 5 (리뷰 {movie.reviews.length}개)
          </span>
        </p>
      </div>
    </section>
  );
}
