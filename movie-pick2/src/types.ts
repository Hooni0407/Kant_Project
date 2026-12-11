export type Genre = "SF" | "액션" | "로맨스" | "드라마";
export type AgeRating =
  | "전체관람가"
  | "12세이상"
  | "15세이상"
  | "청소년관람불가";
export type ShowStatus = "개봉예정" | "상영중" | "상영종료";

export type CastMember = {
  name: string;
  role: string;
  profileImage?: string;
};

export type Review = {
  id: number;
  author: string;
  rating: number;
  content: string;
  createdAt: string;
};

export type Movie = {
  id: number;
  title: string;
  director: string;
  releaseDate: string;
  runningTime: number;
  genres: Genre[];
  ageRating: AgeRating;
  status: ShowStatus;
  posterUrl: string;
  summary: string;
  cast: CastMember[];
  reviews: Review[];
};

export type LoadStatus = "loading" | "success" | "error";

export type ViewMode = "list" | "detail";

export type ReviewInput = {
  author: string;
  rating: number;
  content: string;
};
