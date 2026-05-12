// src/components/layout/Topbar.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, Moon, Sun, Bell } from 'lucide-react';

const Topbar = ({ toggleSidebar, theme, toggleTheme }) => {
  const { t, i18n } = useTranslation();

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={toggleSidebar} className="btn-icon d-md-none" style={{ color: 'var(--text-primary)' }}>
          <Menu size={24} />
        </button>
        <div className="d-none d-md-block">
          <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>{t('app.subtitle')}</span>
        </div>
      </div>

      <div className="topbar-actions">
        <select 
          className="select-input" 
          value={i18n.language} 
          onChange={handleLanguageChange}
          style={{ width: 'auto', padding: '0.4rem' }}
        >
          <option value="fr">FR - Français</option>
          <option value="en">EN - English</option>
          <option value="ar">AR - العربية</option>
        </select>

        <button onClick={toggleTheme} className="btn" style={{ padding: '0.4rem', color: 'var(--text-primary)' }}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button className="btn" style={{ padding: '0.4rem', color: 'var(--text-primary)', position: 'relative' }}>
          <Bell size={20} />
          <span style={{
            position: 'absolute',
            top: '2px', right: '4px',
            width: '8px', height: '8px',
            backgroundColor: 'var(--danger-color)',
            borderRadius: '50%'
          }}></span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
