import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode, fontSize, setFontSize } = useStore();

  return (
    <div>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>→</button>
        <h2>الإعدادات</h2>
        <div style={{ width: 40 }} />
      </div>

      <div className="settings-section">
        <div className="glass-card setting-item">
          <span className="setting-label">الوضع الليلي</span>
          <button
            className={`setting-toggle ${darkMode ? 'active' : ''}`}
            onClick={toggleDarkMode}
          />
        </div>

        <div className="glass-card setting-item">
          <span className="setting-label">حجم الخط</span>
          <div className="font-size-selector">
            {[
              { key: 'small', label: 'ص' },
              { key: 'medium', label: 'م' },
              { key: 'large', label: 'ك' },
              { key: 'xlarge', label: 'كك' },
            ].map((s) => (
              <button
                key={s.key}
                className={`font-size-btn ${fontSize === s.key ? 'active' : ''}`}
                onClick={() => setFontSize(s.key)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: 20, textAlign: 'center', marginTop: 20 }}>
          <p style={{ fontFamily: "'Amiri', serif", fontSize: '1.3rem', marginBottom: 10 }}>أذكار برو</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>تطبيق الأذكار والأدعية التفاعلي</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: 5 }}>الإصدار 1.0</p>
        </div>
      </div>
    </div>
  );
}
