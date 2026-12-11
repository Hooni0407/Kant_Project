type SynopsisProps = {
  summary: string;
};

// 줄거리
export default function Synopsis({ summary }: SynopsisProps) {
  return (
    <section className="section">
      <h3 className="section-title">줄거리</h3>
      <p className="synopsis">{summary}</p>
    </section>
  );
}
