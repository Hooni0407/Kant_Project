import type { Movie } from "../types";
import { formatRunningTime } from "../utils/movie";

type RecommendedMoviesProps = {
  movies: Movie[];
};

// 함께 보면 좋은 영화 (1차 미션: 카드를 복사해서 직접 작성)
export default function RecommendedMovies({ movies }: RecommendedMoviesProps) {
  return (
    <section className="section">
      <h3 className="section-title">함께 보면 좋은 영화</h3>
      <div className="card-grid">
        <div className="card movie-card">
          <div
            className="movie-card-image"
            style={{ backgroundImage: `url(${movies[0].posterUrl})` }}
          />
          <div className="movie-card-body">
            <p className="card-title">{movies[0].title}</p>
            <p className="card-sub">
              {movies[0].genres[0]} · {formatRunningTime(movies[0].runningTime)}
            </p>
          </div>
        </div>
        <div className="card movie-card">
          <div
            className="movie-card-image"
            style={{ backgroundImage: `url(${movies[1].posterUrl})` }}
          />
          <div className="movie-card-body">
            <p className="card-title">{movies[1].title}</p>
            <p className="card-sub">
              {movies[1].genres[0]} · {formatRunningTime(movies[1].runningTime)}
            </p>
          </div>
        </div>
        <div className="card movie-card">
          <div
            className="movie-card-image"
            style={{ backgroundImage: `url(${movies[2].posterUrl})` }}
          />
          <div className="movie-card-body">
            <p className="card-title">{movies[2].title}</p>
            <p className="card-sub">
              {movies[2].genres[0]} · {formatRunningTime(movies[2].runningTime)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
