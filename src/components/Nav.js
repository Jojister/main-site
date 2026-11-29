import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CartIcon } from './Cart';
import './styles/Nav.css';

const NAV_ITEMS = [
  { to: '/#about', en: 'about', jp: 'アバウト' },
  { to: '/#experience', en: 'experience', jp: '経歴' },
  { to: '/#projects', en: 'work', jp: 'プロジェクト' },
  { to: '/#studio', en: 'studio wall', jp: 'スタジオ' },
  { to: '/shop', en: 'shop', jp: 'ショップ' },
  { to: '/#contact', en: 'say hi', jp: 'コンタクト' },
];

const Nav = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Close the phone menu whenever the route or section changes.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = event => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = to => {
    const [path, hash] = to.split('#');
    if (hash) return location.pathname === '/' && location.hash === `#${hash}`;
    return location.pathname === path;
  };

  return (
    <header className={`site-nav ${isScrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
      <nav aria-label={t('Main', 'メイン')}>
        <Link to="/#home" className="brand" aria-label={t('Joji Araki, home', 'ジョージ・アラキ ホーム')}>
          <span className="hanko" aria-hidden="true">ジ</span>
          <b>joji araki</b>
        </Link>

        <div id="nav-links" className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={isActive(item.to) ? 'on' : undefined}
              aria-current={isActive(item.to) ? 'page' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              {t(item.en, item.jp)}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <CartIcon />
          <button
            type="button"
            className="lang-btn"
            onClick={toggleLanguage}
            aria-label={t('Switch to Japanese', '英語に切り替える')}
          >
            <span className={language === 'english' ? 'cur' : ''}>EN</span>
            <span aria-hidden="true">/</span>
            <span className={language === 'japanese' ? 'cur' : ''}>日本語</span>
          </button>
          <button
            type="button"
            className="nav-menu-btn"
            aria-expanded={isMenuOpen}
            aria-controls="nav-links"
            onClick={() => setIsMenuOpen(open => !open)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {isMenuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
            <span className="visually-hidden">{t('Menu', 'メニュー')}</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
