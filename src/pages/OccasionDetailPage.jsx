import { useParams, useNavigate } from 'react-router-dom';
import { azkarData, occasionCategories } from '../data/azkar';
import ZikrCard from '../components/ZikrCard';

export default function OccasionDetailPage() {
  const { key } = useParams();
  const navigate = useNavigate();

  const azkar = azkarData.occasions[key] || [];
  const category = occasionCategories.find(c => c.key === key);
  const label = category ? category.label : key;

  return (
    <div>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>→</button>
        <h2>{label}</h2>
        <div style={{ width: 40 }} />
      </div>

      <div className="scroll-container">
        {azkar.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📖</div>
            <p>لا توجد أذكار في هذا القسم بعد</p>
          </div>
        ) : (
          azkar.map((zikr) => (
            <ZikrCard key={zikr.id} zikr={zikr} category={`occasion_${key}`} />
          ))
        )}
      </div>
    </div>
  );
}
