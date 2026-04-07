import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import { azkarData } from '../data/azkar';

function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
}

function getTimeLabel(time) {
  switch(time) {
    case 'morning': return 'صباح الخير';
    case 'afternoon': return 'مساء النور';
    case 'evening': return 'مساء الخير';
    case 'night': return 'ليلة طيبة';
    default: return '';
  }
}

function getHeroClass(time) {
  if (time === 'evening' || time === 'afternoon') return 'evening';
  if (time === 'night') return 'night';
  return '';
}

export default function HomePage() {
  const getZikrProgress = useStore(s => s.getZikrProgress);
  const timeOfDay = getTimeOfDay();

  const dailyQuote = useMemo(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    return azkarData.dailyQuotes[dayOfYear % azkarData.dailyQuotes.length];
  }, []);

  const morningTotal = azkarData.morning.length;
  const morningDone = azkarData.morning.filter(z => getZikrProgress('morning', z.id) >= z.count).length;
  const eveningTotal = azkarData.evening.length;
  const eveningDone = azkarData.evening.filter(z => getZikrProgress('evening', z.id) >= z.count).length;

  const categories = [
    { key: 'morning', label: 'أذكار الصباح', icon: '🌅', path: '/azkar/morning' },
    { key: 'evening', label: 'أذكار المساء', icon: '🌙', path: '/azkar/evening' },
    { key: 'sleep', label: 'أذكار النوم', icon: '🌜', path: '/azkar/sleep' },
    { key: 'wakeup', label: 'أذكار الاستيقاظ', icon: '⏰', path: '/azkar/wakeup' },
    { key: 'prayer', label: 'أذكار الصلاة', icon: '🕌', path: '/azkar/prayer' },
    { key: 'occasions', label: 'أذكار المناسبات', icon: '📖', path: '/occasions' },
    { key: 'duas', label: 'الأدعية المأثورة', icon: '🤲', path: '/duas' },
    { key: 'names', label: 'أسماء الله الحسنى', icon: '✨', path: '/names' },
    { key: 'favorites', label: 'المفضلة', icon: '⭐', path: '/favorites' },
    { key: 'tasbih', label: 'عداد التسبيح', icon: '📿', path: '/tasbih' },
  ];

  return (
    <div className="scroll-container">
      <div className={`hero-section ${getHeroClass(timeOfDay)}`}>
        <h1 className="hero-title">أذكار برو</h1>
        <p className="hero-subtitle">{getTimeLabel(timeOfDay)}</p>
        <p className="hero-time">
          {new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="glass-card daily-quote">
        {dailyQuote}
      </div>

      <div className="progress-section">
        <div className="glass-card progress-card">
          <h4>أذكار الصباح</h4>
          <span className="progress-text">{morningDone}/{morningTotal}</span>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${(morningDone / morningTotal) * 100}%` }} />
          </div>
        </div>
        <div className="glass-card progress-card">
          <h4>أذكار المساء</h4>
          <span className="progress-text">{eveningDone}/{eveningTotal}</span>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${(eveningDone / eveningTotal) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="categories-grid">
        {categories.map(cat => (
          <Link key={cat.key} to={cat.path} className="glass-card category-card">
            <div className="category-icon">{cat.icon}</div>
            <div className="category-label">{cat.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
