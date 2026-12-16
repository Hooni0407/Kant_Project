import type { Movie } from "../types";

export const movies: Movie[] = [
  {
    id: 1,
    title: "어벤져스: 엔드게임",
    director: "안소니 루소, 조 루소",
    releaseDate: "2019-04-24",
    runningTime: 181,
    genres: ["액션", "SF"],
    ageRating: "12세이상",
    status: "상영종료",
    posterUrl: "/images/endgame.jpg",
    summary:
      "타노스의 핑거스냅으로 우주 생명체의 절반이 사라진 지 5년. 살아남은 어벤져스는 양자 영역을 통해 과거로 돌아가 인피니티 스톤을 모으고, 사라진 이들을 되찾기 위한 마지막 싸움에 나선다.",
    cast: [
      { name: "로버트 다우니 주니어", role: "토니 스타크 / 아이언맨" },
      { name: "크리스 에반스", role: "스티브 로저스 / 캡틴 아메리카" },
      { name: "마크 러팔로", role: "브루스 배너 / 헐크" },
      { name: "크리스 헴스워스", role: "토르" },
      { name: "스칼렛 요한슨", role: "나타샤 로마노프 / 블랙 위도우" },
      { name: "제레미 레너", role: "클린트 바튼 / 호크아이" },
      { name: "폴 러드", role: "스콧 랭 / 앤트맨" },
      { name: "브리 라슨", role: "캐럴 댄버스 / 캡틴 마블" },
      { name: "조슈 브롤린", role: "타노스" },
    ],

    reviews: [
      {
        id: 1,
        author: "user01",
        rating: 5,
        content:
          "10년 넘게 이어진 시리즈를 이렇게 마무리하다니, 마지막 전투 장면은 소름이었어요. 제 인생 영화입니다.",
        createdAt: "2019-04-25",
      },
      {
        id: 2,
        author: "user02",
        rating: 4,
        content:
          "3시간이 짧게 느껴졌어요. 다만 이전 작품을 안 보면 따라가기 어려울 수 있어요.",
        createdAt: "2019-04-27",
      },
      {
        id: 3,
        author: "user03",
        rating: 5,
        content: "극장에서 관객들이 함께 환호하던 순간이 아직도 기억나요.",
        createdAt: "2019-05-01",
      },
    ],
  },
  {
    id: 2,
    title: "어벤져스: 인피니티 워",
    director: "안소니 루소, 조 루소",
    releaseDate: "2018-04-25",
    runningTime: 149,
    genres: ["액션", "SF"],
    ageRating: "12세이상",
    status: "상영종료",
    posterUrl: "/images/infinity-war.jpg",
    summary:
      "인피니티 스톤을 모아 우주의 절반을 없애려는 타노스에 맞서 어벤져스와 동료들이 힘을 합친다.",
    cast: [],
    reviews: [],
  },
  {
    id: 3,
    title: "캡틴 아메리카: 시빌 워",
    director: "안소니 루소, 조 루소",
    releaseDate: "2016-04-27",
    runningTime: 147,
    genres: ["액션", "SF"],
    ageRating: "12세이상",
    status: "상영종료",
    posterUrl: "/images/civil-war.jpg",
    summary:
      "히어로 활동을 정부가 관리하자는 협정을 두고 어벤져스가 아이언맨 편과 캡틴 아메리카 편으로 갈라선다.",
    cast: [],
    reviews: [],
  },
  {
    id: 4,
    title: "아이언맨",
    director: "존 파브로",
    releaseDate: "2008-04-30",
    runningTime: 126,
    genres: ["액션", "SF"],
    ageRating: "12세이상",
    status: "상영종료",
    posterUrl: "/images/iron-man.jpg",
    summary:
      "무기 회사 대표 토니 스타크가 납치된 뒤 직접 만든 강화 슈트로 탈출하고, 아이언맨으로 다시 태어난다.",
    cast: [],
    reviews: [],
  },
];

export const mainMovie = movies[0];
export const recommendedMovies = movies.slice(1);
