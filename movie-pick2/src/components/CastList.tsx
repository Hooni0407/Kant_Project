import type { CastMember } from "../types";

type CastListProps = {
  cast: CastMember[];
};

// 출연진 (1차 미션: 카드를 복사해서 직접 작성)
export default function CastList({ cast }: CastListProps) {
  return (
    <section id="cast" className="section">
      <h3 className="section-title">출연진</h3>
      <div className="card-grid">
        <div className="card">
          <p className="card-title">{cast[0].name}</p>
          <p className="card-sub">{cast[0].role}</p>
        </div>
        <div className="card">
          <p className="card-title">{cast[1].name}</p>
          <p className="card-sub">{cast[1].role}</p>
        </div>
        <div className="card">
          <p className="card-title">{cast[2].name}</p>
          <p className="card-sub">{cast[2].role}</p>
        </div>
      </div>
    </section>
  );
}
