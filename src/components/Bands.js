import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './styles/Bands.css';

const TOP = {
  en: ['software', 'oil paint', 'watercolor', 'android apps', 'upcycled surfboards', 'seL4'],
  jp: ['ソフトウェア', '油絵', '水彩画', 'Androidアプリ', 'サーフボードの再生', 'seL4'],
};
const BOTTOM = {
  en: ['SOFTWARE', 'PAINTING', 'PRINTS', 'COMMISSIONS'],
  jp: ['ソフトウェア', '絵画', 'プリント', '作品依頼'],
};

// Repeats the words so the track can scroll -50% and loop seamlessly.
const Track = ({ words, mark }) => {
  const run = [...words, ...words, ...words];
  return (
    <div className="band-track">
      {[0, 1].map(copy => (
        <span key={copy}>
          {run.map((word, i) => (
            <React.Fragment key={`${copy}-${i}`}>
              {word}
              <span className="band-mark">{mark}</span>
            </React.Fragment>
          ))}
        </span>
      ))}
    </div>
  );
};

const Bands = () => {
  const { language } = useLanguage();
  const key = language === 'english' ? 'en' : 'jp';
  return (
    <div className="bands" aria-hidden="true">
      <div className="band band-dark">
        <Track words={TOP[key]} mark="✺" />
      </div>
      <div className="band band-cobalt">
        <Track words={BOTTOM[key]} mark="●" />
      </div>
    </div>
  );
};

export default Bands;
