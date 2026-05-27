import React from 'react';

export default function Header({ theme, setTheme }) {
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="app-header">
      <div className="container header-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <a href="/" className="logo-link" onClick={(e) => e.preventDefault()}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ 
              fontFamily: 'var(--font-heading)', 
              fontWeight: 800, 
              fontSize: '22px', 
              color: 'var(--text-primary)',
              letterSpacing: '-0.5px',
              transition: 'color 0.3s ease'
            }}>
              Koin<span style={{ color: '#FF9900' }}>X</span>
            </span>
            <span style={{ 
              fontSize: '8px', 
              fontWeight: 600, 
              color: 'var(--text-muted)', 
              alignSelf: 'flex-start',
              marginTop: '4px',
              transition: 'color 0.3s ease'
            }}>®</span>
          </div>
        </a>

        {/* Compact Minimalist 3D Theme Switcher */}
        <div 
          className={`theme-toggle-compact ${theme === 'light' ? 'state-light' : 'state-dark'}`}
          onClick={toggleTheme}
          title="Toggle Light/Dark Theme"
        >
          <div className="theme-compact-knob"></div>
        </div>
      </div>
    </header>
  );
}
