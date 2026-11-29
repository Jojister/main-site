import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import productsData from '../data/products.json';
import imageMap from '../utils/imageMap';
import useDialog from '../hooks/useDialog';
import { useLanguage } from '../context/LanguageContext';
import './styles/StudioWall.css';

// Salon hang: each piece gets a frame style and a slight tilt by position, so the wall
// still looks hand-hung after filtering.
const HANG = [
  { frame: 'frame', rot: -1.2, width: 100 },
  { frame: 'mat', rot: 0.8, width: 88 },
  { frame: 'bare', rot: -0.4, width: 94 },
  { frame: 'mat', rot: 1.4, width: 82 },
  { frame: 'frame', rot: 0.5, width: 92 },
  { frame: 'bare', rot: -1.6, width: 100 },
  { frame: 'frame', rot: 1, width: 86 },
];

const reduceMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 3D tilt + glare that follows the pointer over a piece.
const tiltHandlers = {
  onPointerMove: event => {
    if (event.pointerType !== 'mouse' || reduceMotion()) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty('--ry', `${(px - 0.5) * 14}deg`);
    el.style.setProperty('--rx', `${(0.5 - py) * 12}deg`);
    el.style.setProperty('--gx', `${px * 100}%`);
    el.style.setProperty('--gy', `${py * 100}%`);
  },
  onPointerLeave: event => {
    const el = event.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  },
};

// Number of salon columns for the current width. Real flex columns instead of CSS
// multi-column, which clips rotated pieces at the bottom in some browsers (Safari).
const columnQuery = () => {
  if (typeof window.matchMedia !== 'function') return 3;
  return window.matchMedia('(max-width: 1000px)').matches ? 2 : 3;
};

const useColumnCount = () => {
  const [count, setCount] = useState(columnQuery);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const query = window.matchMedia('(max-width: 1000px)');
    const update = () => setCount(columnQuery());
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return count;
};

const StudioWall = ({ standalone = false }) => {
  const { t } = useLanguage();
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);
  const dialogRef = useDialog(Boolean(selected), close);

  const { prints, categories } = productsData;
  const shown = category === 'all' ? prints : prints.filter(p => p.category === category);
  const Heading = standalone ? 'h1' : 'h2';
  const columnCount = useColumnCount();
  const columns = Array.from({ length: columnCount }, () => []);
  shown.forEach((print, i) => columns[i % columnCount].push({ print, i }));

  return (
    <section id="studio" className={`wall ${standalone ? 'wall-page' : ''}`}>
      <div className="wall-inner">
        <div className="sec-title">
          <Heading>
            {t('the studio ', 'スタジオの')}
            <em>{t('wall', '壁')}</em>
          </Heading>
          <div className="chips wall-filters" role="group" aria-label={t('Filter artwork', '作品を絞り込む')}>
            {categories.map(c => (
              <button
                key={c.id}
                type="button"
                className="chip"
                aria-pressed={category === c.id}
                onClick={() => setCategory(c.id)}
              >
                {t(c.id === 'all' ? 'everything' : c.label.toLowerCase(), c.labelJp)}
              </button>
            ))}
          </div>
        </div>

        <div className="salon">
          {columns.map((column, c) => (
            <div className="salon-col" key={c}>
              {column.map(({ print, i }) => {
                const hang = HANG[i % HANG.length];
                return (
                  <figure
                    key={print.id}
                    className={`piece ${hang.frame}`}
                    style={{ '--rot': `${hang.rot}deg`, '--w': `${hang.width}%` }}
                  >
                    <button
                      type="button"
                      className="piece-art"
                      onClick={() => setSelected(print)}
                      aria-label={t(`View ${print.title}`, `${print.titleJp}を見る`)}
                      {...tiltHandlers}
                    >
                      <img src={imageMap[print.image]} alt="" loading="lazy" decoding="async" />
                      <span className="glare" aria-hidden="true" />
                    </button>
                    <figcaption className="museum-label">
                      <b>{t(print.title, print.titleJp)}</b>
                      <span className="mono">{t(print.categoryLabel, print.categoryLabelJp)}</span>
                      <Link className="mono price" to={`/shop?print=${print.id}`}>
                        {t(`prints from $${print.sizes[0].price}`, `プリント $${print.sizes[0].price}〜`)}
                      </Link>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>

        <Link to="/shop" className="sticker" aria-label={t('Shop prints', 'プリントを購入')}>
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <polygon
              fill="var(--lemon)"
              points="100,4 116,30 146,14 150,48 184,46 172,78 198,100 172,122 184,154 150,152 146,186 116,170 100,196 84,170 54,186 50,152 16,154 28,122 2,100 28,78 16,46 50,48 54,14 84,30"
            />
          </svg>
          <span className="sticker-text">
            {t('take one home', '持ち帰ろう')}
            <small>{t('prints · $15+ · ships to US/CA/JP', 'プリント · $15〜 · 米/加/日へ発送')}</small>
          </span>
        </Link>
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={close}>
          <div
            ref={dialogRef}
            className="modal lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            tabIndex={-1}
            onClick={e => e.stopPropagation()}
          >
            <button type="button" className="modal-close" onClick={close} aria-label={t('Close', '閉じる')}>
              ✕
            </button>
            <div className="lightbox-image">
              <img src={imageMap[selected.image]} alt={selected.title} />
            </div>
            <div className="lightbox-info">
              <span className="mono">{t(selected.categoryLabel, selected.categoryLabelJp)}</span>
              <h2 id="lightbox-title">{t(selected.title, selected.titleJp)}</h2>
              <p>{t(selected.description, selected.descriptionJp)}</p>
              <Link to={`/shop?print=${selected.id}`} className="btn">
                {t(`buy a print · from $${selected.sizes[0].price}`, `プリントを購入 · $${selected.sizes[0].price}〜`)}
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default StudioWall;
