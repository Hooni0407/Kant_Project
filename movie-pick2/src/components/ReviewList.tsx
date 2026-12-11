import type { Review } from "../types";
import { getAverageRating, getStars } from "../utils/movie";

type ReviewListProps = {
  reviews: Review[];
};

// 관객 리뷰 + 평균 평점 (1차 미션: 카드를 복사해서 직접 작성)
export default function ReviewList({ reviews }: ReviewListProps) {
  return (
    <section id="review" className="section">
      <h3 className="section-title">
        관객 리뷰{" "}
        <span className="highlight">평균 {getAverageRating(reviews)}</span>
      </h3>
      <div className="card-grid">
        <div className="card">
          <p className="stars">{getStars(reviews[0].rating)}</p>
          <p className="review-content">{reviews[0].content}</p>
          <p className="card-sub">{reviews[0].author}</p>
        </div>
        <div className="card">
          <p className="stars">{getStars(reviews[1].rating)}</p>
          <p className="review-content">{reviews[1].content}</p>
          <p className="card-sub">{reviews[1].author}</p>
        </div>
        <div className="card">
          <p className="stars">{getStars(reviews[2].rating)}</p>
          <p className="review-content">{reviews[2].content}</p>
          <p className="card-sub">{reviews[2].author}</p>
        </div>
      </div>
    </section>
  );
}
