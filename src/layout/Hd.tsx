import React from 'react';

interface HdProps{
    cls: string;
}

const Hd: React.FC<HdProps>=({cls}) => {
  return (
    <header className={cls}>
      {/* 로고 */}
      <div className="hd-logo">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12l2 2 4-4" />
        </svg>
        <span className="hd-logo-text">MyBrand</span>
      </div>

      {/* 햄버거 메뉴 */}
      <button className="hd-hamburger " aria-label="menu">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* 네비게이션 메뉴 */}
      <nav className="hd-nav">
        <ul className="flex space-x-6">
          <li><a href="#">Home</a></li>
          <li><a href="#">Shop</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      {/* 유틸 메뉴 */}
      <div className="hd-utils">
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>

        <a href="https://www.kakao.com" target="_blank" rel="noopener noreferrer" aria-label="KakaoTalk">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C6.48 2 2 5.94 2 10.5c0 2.87 2.01 5.41 5.06 6.85L6 22l4.45-3.1c.51.06 1.03.1 1.55.1 5.52 0 10-3.94 10-8.5S17.52 2 12 2z" />
          </svg>
        </a>
      </div>
    </header>
  );
}
export default Hd;