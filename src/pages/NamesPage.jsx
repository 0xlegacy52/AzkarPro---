import { useNavigate } from 'react-router-dom';
import { azkarData } from '../data/azkar';

export default function NamesPage() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>→</button>
        <h2>أسماء الله الحسنى</h2>
        <div style={{ width: 40 }} />
      </div>

      <div className="names-grid">
        {azkarData.namesOfAllah.map((name) => (
          <div key={name.number} className="glass-card name-card slide-in">
            <div className="number">{name.number}</div>
            <div className="name">{name.name}</div>
            <div className="meaning">{name.meaning}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
