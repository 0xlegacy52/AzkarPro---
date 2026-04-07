import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';

export default function StatsPage() {
  const navigate = useNavigate();
  const getStreak = useStore(s => s.getStreak);
  const getTotalTasbih = useStore(s => s.getTotalTasbih);
  const getHeatmapData = useStore(s => s.getHeatmapData);

  const morningStreak = getStreak('morning');
  const eveningStreak = getStreak('evening');
  const maxStreak = Math.max(morningStreak, eveningStreak);
  const totalTasbih = getTotalTasbih();
  const heatmapData = getHeatmapData();

  const getLevel = (count) => {
    if (count === 0) return '';
    if (count === 1) return 'level-1';
    if (count === 2) return 'level-2';
    if (count === 3) return 'level-3';
    return 'level-4';
  };

  return (
    <div>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>→</button>
        <h2>الإحصائيات</h2>
        <div style={{ width: 40 }} />
      </div>

      <div className="stats-section">
        <div className="glass-card stat-card">
          <div className="stat-value">🔥 {maxStreak}</div>
          <div className="stat-label">أطول سلسلة مواظبة (يوم)</div>
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <div className="glass-card stat-card" style={{ flex: 1 }}>
            <div className="stat-value" style={{ fontSize: '1.8rem' }}>{morningStreak}</div>
            <div className="stat-label">سلسلة الصباح</div>
          </div>
          <div className="glass-card stat-card" style={{ flex: 1 }}>
            <div className="stat-value" style={{ fontSize: '1.8rem' }}>{eveningStreak}</div>
            <div className="stat-label">سلسلة المساء</div>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-value">📿 {totalTasbih.toLocaleString('ar-SA')}</div>
          <div className="stat-label">إجمالي التسبيحات</div>
        </div>

        <h3 className="section-title">خريطة المواظبة (90 يوم)</h3>
        <div className="glass-card">
          <div className="heatmap">
            {heatmapData.map((day, i) => (
              <div
                key={i}
                className={`heatmap-cell ${getLevel(day.count)}`}
                title={`${day.date}: ${day.count}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
