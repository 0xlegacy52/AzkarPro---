import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';

const dhikrOptions = [
  'سبحان الله',
  'الحمد لله',
  'الله أكبر',
  'لا إله إلا الله',
  'أستغفر الله',
  'لا حول ولا قوة إلا بالله',
];

const targetOptions = [33, 100, 500, 1000];

export default function TasbihPage() {
  const navigate = useNavigate();
  const {
    tasbihCount,
    tasbihTarget,
    tasbihDhikr,
    tasbihCustom,
    tasbihCustomTarget,
    incrementTasbih,
    resetTasbih,
    setTasbihTarget,
    setTasbihDhikr,
    setTasbihCustom,
    setTasbihCustomTarget,
    getTodayTasbih,
    getTotalTasbih,
  } = useStore();

  const [animating, setAnimating] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [showCustomTarget, setShowCustomTarget] = useState(false);

  const handleTap = useCallback(() => {
    incrementTasbih();
    setAnimating(true);
    setTimeout(() => setAnimating(false), 150);

    if ((tasbihCount + 1) % tasbihTarget === 0 && tasbihCount > 0) {
      if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    }
  }, [tasbihCount, tasbihTarget, incrementTasbih]);

  const progress = (tasbihCount % tasbihTarget) / tasbihTarget;
  const circumference = 2 * Math.PI * 110;
  const offset = circumference - progress * circumference;
  const currentDhikr = showCustom ? tasbihCustom : tasbihDhikr;

  const handleShare = () => {
    const text = `📿 أتممت ${tasbihCount} تسبيحة اليوم\n${currentDhikr}\nمن تطبيق أذكار برو`;
    if (navigator.share) {
      navigator.share({ text });
    } else {
      navigator.clipboard.writeText(text);
    }
  };

  const handleCustomTargetApply = () => {
    const val = parseInt(tasbihCustomTarget, 10);
    if (val > 0) {
      setTasbihTarget(val);
      setShowCustomTarget(false);
    }
  };

  const isCustomTarget = !targetOptions.includes(tasbihTarget);

  return (
    <div>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>→</button>
        <h2>عداد التسبيح</h2>
        <div style={{ width: 40 }} />
      </div>

      <div className="tasbih-page">
        <div className="tasbih-dhikr-selector">
          {dhikrOptions.map((d) => (
            <button
              key={d}
              className={`tasbih-dhikr-btn ${!showCustom && tasbihDhikr === d ? 'active' : ''}`}
              onClick={() => { setTasbihDhikr(d); setShowCustom(false); }}
            >
              {d}
            </button>
          ))}
          <button
            className={`tasbih-dhikr-btn ${showCustom ? 'active' : ''}`}
            onClick={() => setShowCustom(true)}
          >
            مخصص
          </button>
        </div>

        {showCustom && (
          <input
            className="custom-input"
            placeholder="اكتب ذكرك هنا..."
            value={tasbihCustom}
            onChange={(e) => setTasbihCustom(e.target.value)}
            style={{ maxWidth: 300, margin: '10px 0' }}
          />
        )}

        <div className="tasbih-target-selector">
          {targetOptions.map((t) => (
            <button
              key={t}
              className={`tasbih-target-btn ${tasbihTarget === t ? 'active' : ''}`}
              onClick={() => { setTasbihTarget(t); setShowCustomTarget(false); }}
            >
              {t}
            </button>
          ))}
          <button
            className={`tasbih-target-btn ${showCustomTarget || isCustomTarget ? 'active' : ''}`}
            onClick={() => setShowCustomTarget(true)}
          >
            {isCustomTarget ? tasbihTarget : 'مخصص'}
          </button>
        </div>

        {showCustomTarget && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '10px 0' }}>
            <input
              className="custom-input"
              type="number"
              min="1"
              placeholder="أدخل الهدف..."
              value={tasbihCustomTarget}
              onChange={(e) => setTasbihCustomTarget(e.target.value)}
              style={{ maxWidth: 180 }}
            />
            <button className="add-btn" onClick={handleCustomTargetApply}>
              تأكيد
            </button>
          </div>
        )}

        <div
          className={`tasbih-circle ${animating ? 'pulse' : ''}`}
          onClick={handleTap}
        >
          <svg className="tasbih-progress-ring" viewBox="0 0 230 230">
            <circle className="bg" cx="115" cy="115" r="110" />
            <circle
              className="fill"
              cx="115"
              cy="115"
              r="110"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <span className="count">{tasbihCount}</span>
          <span className="label">اضغط للعد</span>
        </div>

        <p style={{ textAlign: 'center', fontFamily: "'Amiri', serif", fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: 10 }}>
          {currentDhikr}
        </p>

        <div className="tasbih-info">
          <p>الهدف: <span className="highlight">{tasbihTarget}</span></p>
          <p>اليوم: <span className="highlight">{getTodayTasbih()}</span> تسبيحة</p>
          <p>الإجمالي: <span className="highlight">{getTotalTasbih()}</span></p>
        </div>

        <div className="tasbih-actions">
          <button className="tasbih-action" onClick={resetTasbih}>
            ↺ إعادة
          </button>
          <button className="tasbih-action" onClick={handleShare}>
            ↗ مشاركة
          </button>
        </div>
      </div>
    </div>
  );
}
