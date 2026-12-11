import type { Review } from "../types";

// 181 → "3시간 1분"
export function formatRunningTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${hours}시간 ${rest}분`;
}

// 리뷰 별점 평균 (소수점 한 자리)
export function getAverageRating(reviews: Review[]): string {
  if (reviews.length === 0) return "0.0";
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return (total / reviews.length).toFixed(1);
}

// 4 → "★★★★☆"
export function getStars(rating: number): string {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}
