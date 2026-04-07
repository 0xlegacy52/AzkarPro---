import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { azkarData } from '../data/azkar';
import ZikrCard from '../components/ZikrCard';

function getAllAzkar() {
  const all = [];
  ['morning', 'evening', 'sleep', 'wakeup', 'prayer'].forEach(cat => {
    (azkarData[cat] || []).forEach(z => all.push({ ...z, category: cat }));
  });
  Object.keys(azkarData.occasions).forEach(key => {
    azkarData.occasions[key].forEach(z => all.push({ ...z, category: `occasion_${key}` }));
  });
  azkarData.duas.forEach(z => all.push({ ...z, category: 'duas' }));
  return all;
}

export default function FavoritesPage() {
  const navigate = useNavigate();
  const favorites = useStore(s => s.favorites);

  const allAzkar = getAllAzkar();
  const favoriteAzkar = allAzkar.filter(z => favorites.includes(z.id));

  return (
    <div>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>→</button>
        <h2>المفضلة</h2>
        <div style={{ width: 40 }} />
      </div>

      <div className="scroll-container">
        {favoriteAzkar.length === 0 ? (
          <div className="empty-state">
            <div className="icon">⭐</div>
            <p>لم تضف أي ذكر للمفضلة بعد</p>
            <p style={{ fontSize: '0.8rem', marginTop: 8 }}>اضغط على ☆ في أي ذكر لإضافته</p>
          </div>
        ) : (
          favoriteAzkar.map((zikr) => (
            <ZikrCard key={zikr.id} zikr={zikr} category={zikr.category} />
          ))
        )}
      </div>
    </div>
  );
}
