import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { User, Palette } from 'lucide-react';

const Profile = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const themes = [
    { id: 'dark', name: 'Dark Mode', color: '#3b82f6' },
    { id: 'cyberpunk', name: 'Cyberpunk', color: '#ff00ea' },
    { id: 'lofi', name: 'Lo-Fi', color: '#f28482' },
    { id: 'retro', name: 'Retro', color: '#ffb703' }
  ];

  return (
    <div className="page-container">
      <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <User size={40} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.8rem', margin: 0 }}>Arunav Iyer</h2>
            <p style={{ opacity: 0.7 }}>Gesturing since 2026</p>
          </div>
        </div>

        <div className="glass-panel" style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', marginTop: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Palette size={20} /> Global Theme
          </h3>
          <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>Change the vibe across the entire application.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem' }}>
            {themes.map((t) => (
              <button 
                key={t.id}
                className="btn"
                style={{ 
                  background: theme === t.id ? t.color : 'rgba(255,255,255,0.05)',
                  color: theme === t.id ? '#fff' : 'var(--text-main)',
                  border: `1px solid ${theme === t.id ? 'transparent' : 'var(--glass-border)'}`,
                  opacity: theme === t.id ? 1 : 0.8,
                  padding: '1rem 0',
                  boxShadow: theme === t.id ? `0 0 15px ${t.color}88` : 'none'
                }}
                onClick={() => setTheme(t.id)}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
