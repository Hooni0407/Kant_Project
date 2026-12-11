import { useState, useEffect } from "react";
import type { LoadStatus, Movie } from "./types";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Footer from "./components/Footer";

// App은 컴포넌트를 조립하는 역할만 담당
export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  async function loadMovies() {
    setStatus("loading");
    try {
      const res = await fetch("/api/movies.json", { cache: "no-store" });
      if (!res.ok) throw new Error("요청 실패");
      const data: Movie[] = await res.json();
      setMovies(data);
      setStatus("success");
    } catch (e) {
      setStatus("error");
    }
  }
  useEffect(() => {
    loadMovies();
  }, []);

  if (status === "loading") return <p>불러오는 중...</p>;
  if (status === "error")
    return (
      <div>
        <p>영화를 불러오지 못했습니다.</p>
        <button onClick={loadMovies} className="font-semibold">
          다시 시도
        </button>
      </div>
    );

  const mainMovie = movies[0];
  const recommendedMovies = movies.slice(1);

  return (
    <>
      <Header />
      <main className="container">
        <MovieInfo movie={mainMovie} />
        <Synopsis summary={mainMovie.summary} />
        <CastList cast={mainMovie.cast} />
        <ReviewList reviews={mainMovie.reviews} />
        <RecommendedMovies movies={recommendedMovies} />
      </main>
      <Footer />
    </>
  );
}
