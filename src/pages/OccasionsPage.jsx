import { Link, useNavigate } from 'react-router-dom';
import { occasionCategories } from '../data/azkar';

export default function OccasionsPage() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>→</button>
        <h2>أذكار المناسبات</h2>
        <div style={{ width: 40 }} />
      </div>

      <div className="occasions-list">
        {occasionCategories.map((cat) => (
          <Link key={cat.key} to={`/occasions/${cat.key}`} className="glass-card occasion-card">
            <div className="occasion-icon">{cat.icon}</div>
            <div className="occasion-label">{cat.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
