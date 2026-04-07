import { useState } from 'react';
import useStore from '../store/useStore';

export default function ZikrCard({ zikr, category }) {
  const [animating, setAnimating] = useState(false);
  const incrementZikr = useStore((s) => s.incrementZikr);
  const getZikrProgress = useStore((s) => s.getZikrProgress);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const isFavorite = useStore((s) => s.isFavorite);

  const current = getZikrProgress(category, zikr.id);
  const completed = current >= zikr.count;
  const fav = isFavorite(zikr.id);

  const handleClick = () => {
    if (completed) return;
    incrementZikr(category, zikr.id);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 300);

    if (current + 1 >= zikr.count) {
      if (navigator.vibrate) navigator.vibrate(200);
    }
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({ text: zikr.text });
    } else {
      navigator.clipboard.writeText(zikr.text);
    }
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(zikr.id);
  };

  return (
    <div
      className={`glass-card zikr-card ${completed ? 'completed' : ''} ${animating ? 'pulse' : ''} slide-in`}
      onClick={handleClick}
    >
      <p className="zikr-text">{zikr.text}</p>

      <div className="zikr-meta">
        <span className="zikr-meaning">{zikr.meaning}</span>
        <div className="zikr-counter">
          <span className={`zikr-count-badge ${completed ? 'done' : ''}`}>
            {completed ? '✓' : `${current}/${zikr.count}`}
          </span>
        </div>
      </div>

      {zikr.virtue && <p className="zikr-virtue">{zikr.virtue}</p>}

      <div className="zikr-meta" style={{ marginTop: 8 }}>
        <span className="zikr-source">{zikr.source}</span>
      </div>

      <div className="zikr-actions">
        <button
          className={`zikr-action-btn ${fav ? 'favorited' : ''}`}
          onClick={handleFavorite}
        >
          {fav ? '★' : '☆'} مفضلة
        </button>
        <button className="zikr-action-btn" onClick={handleShare}>
          ↗ مشاركة
        </button>
      </div>
    </div>
  );
}
