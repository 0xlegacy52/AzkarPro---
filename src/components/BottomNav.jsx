import { Link, useLocation } from 'react-router-dom';

const tabs = [
  { path: '/', label: 'الرئيسية', icon: '🏠' },
  { path: '/tasbih', label: 'التسبيح', icon: '📿' },
  { path: '/stats', label: 'الإحصائيات', icon: '📊' },
  { path: '/settings', label: 'الإعدادات', icon: '⚙️' },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => (
        <Link
          key={tab.path}
          to={tab.path}
          className={`nav-item ${location.pathname === tab.path ? 'active' : ''}`}
        >
          <span className="icon">{tab.icon}</span>
          <span>{tab.label}</span>
        </Link>
      ))}
    </nav>
  );
}
