import React from 'react';
import experience from '../data/experience.json';
import { useLanguage } from '../context/LanguageContext';
import './styles/Experience.css';

const Experience = () => {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section experience">
      <div className="sec-title">
        <h2>
          {t('where I’ve ', '')}
          <em>{t('worked', '経歴')}</em>
        </h2>
        <span className="mono">{t('co-ops & research', 'コープと研究')}</span>
      </div>

      <ol className="xp-list">
        {experience.map(job => (
          <li key={job.id} className="xp-row">
            <h3 className="xp-company">
              {job.company}
              {job.current && <span className="xp-now">{t('now', '現在')}</span>}
            </h3>
            <div className="xp-role">
              {t(job.role, job.roleJp)}
              <span className="mono">
                {t(job.place, job.placeJp)} · {t(job.dates, job.datesJp)}
              </span>
            </div>
            <p className="xp-summary">{t(job.summary, job.summaryJp)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
