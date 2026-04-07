import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import useStore from '../store/useStore';
import { azkarData } from '../data/azkar';
import ZikrCard from '../components/ZikrCard';

const categoryLabels = {
  morning: 'أذكار الصباح',
  evening: 'أذكار المساء',
  sleep: 'أذكار النوم',
  wakeup: 'أذكار الاستيقاظ',
  prayer: 'أذكار الصلاة',
};

export default function AzkarPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const getZikrProgress = useStore(s => s.getZikrProgress);
  const resetCategoryProgress = useStore(s => s.resetCategoryProgress);
  const markDayComplete = useStore(s => s.markDayComplete);
  const scrollRef = useRef(null);

  const azkar = azkarData[category] || [];
  const label = categoryLabels[category] || category;

  const doneCount = azkar.filter(z => getZikrProgress(category, z.id) >= z.count).length;
  const allDone = doneCount === azkar.length && azkar.length > 0;

  useEffect(() => {
    if (allDone) {
      markDayComplete(category);
    }
  }, [allDone, category, markDayComplete]);

  useEffect(() => {
    const firstIncomplete = azkar.findIndex(z => getZikrProgress(category, z.id) < z.count);
    if (firstIncomplete > 0 && scrollRef.current) {
      const cards = scrollRef.current.querySelectorAll('.zikr-card');
      if (cards[firstIncomplete]) {
        setTimeout(() => {
          cards[firstIncomplete].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
      }
    }
  }, []);

  return (
    <div>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>→</button>
        <h2>{label}</h2>
        <div style={{ width: 40 }} />
      </div>

      {allDone && (
        <div className="completed-badge">
          ✓ أكملت جميع الأذكار
        </div>
      )}

      <div className="scroll-container" ref={scrollRef}>
        {azkar.map((zikr) => (
          <ZikrCard key={zikr.id} zikr={zikr} category={category} />
        ))}

        <button className="reset-btn" onClick={() => resetCategoryProgress(category)}>
          ↺ أعد من البداية
        </button>
      </div>
    </div>
  );
}
