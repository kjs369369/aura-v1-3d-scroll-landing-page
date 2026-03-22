import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: '전시안내', to: '/exhibition' },
  { label: '초대', to: '/invitation' },
  { label: '갤러리', to: '/gallery' },
  { label: '행사소식', to: '/news' },
  { label: 'Q&A', to: '/qna' },
  { label: '히스토리', to: '/history' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 페이지 이동 시 메뉴 닫기 + 스크롤 복원
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050505]/90 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/exhibition" className="font-display text-xl font-bold tracking-tight text-white">
          CANVAS <span className="gradient-text">ART</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm transition-colors duration-300 relative ${
                location.pathname === link.to
                  ? 'text-accent'
                  : 'text-zinc-400 hover:text-accent'
              }`}
            >
              {link.label}
              {location.pathname === link.to && (
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent rounded-full" />
              )}
            </Link>
          ))}
          <a
            href="https://forms.gle/4t1NoXw5NoBHeD139"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm px-5 py-2 rounded-full bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-all duration-300"
          >
            참가 신청
          </a>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 열기"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0a]/98 backdrop-blur-xl border-t border-white/5">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-base py-2 transition-colors ${
                  location.pathname === link.to
                    ? 'text-accent font-semibold'
                    : 'text-zinc-300 hover:text-accent'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://forms.gle/4t1NoXw5NoBHeD139"
              target="_blank"
              rel="noopener noreferrer"
              className="text-center mt-2 px-5 py-3 rounded-full bg-accent text-black font-semibold"
            >
              참가 신청
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
