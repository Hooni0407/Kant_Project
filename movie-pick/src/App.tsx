import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Footer from "./components/Footer";
import { mainMovie, recommendedMovies } from "./data/movies";

// App은 컴포넌트를 조립하는 역할만 담당
export default function App() {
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
