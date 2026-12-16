// 페이지 상단 영역: 로고 + 메뉴
export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <h1 className="logo">MOVIE PICK</h1>
        <nav className="nav">
          <a href="#info">소개</a>
          <a href="#cast">출연진</a>
          <a href="#review">리뷰</a>
        </nav>
      </div>
    </header>
  );
}
