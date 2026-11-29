import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './styles/Contact.css';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer mono">
      <span>© {currentYear} Joji Araki</span>
      <span>{t('Boston, MA', 'マサチューセッツ州ボストン')}</span>
      <a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
        {t('back to top ↑', 'トップへ ↑')}
      </a>
    </footer>
  );
};

export default Footer;
