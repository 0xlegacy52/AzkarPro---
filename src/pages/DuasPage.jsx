import { useNavigate } from 'react-router-dom';
import { azkarData } from '../data/azkar';
import ZikrCard from '../components/ZikrCard';

export default function DuasPage() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>→</button>
        <h2>الأدعية المأثورة</h2>
        <div style={{ width: 40 }} />
      </div>

      <div className="scroll-container">
        {azkarData.duas.map((dua) => (
          <ZikrCard key={dua.id} zikr={dua} category="duas" />
        ))}
      </div>
    </div>
  );
}
