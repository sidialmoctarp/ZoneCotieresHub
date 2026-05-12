// src/components/layout/Sidebar.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  LayoutDashboard, Map, Play, ThermometerSun, Waves, 
  Leaf, Trees, Globe2, BrainCircuit, BellRing, Download, Settings
} from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView, isOpen, toggleSidebar }) => {
  const { t } = useTranslation();

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
    { id: 'geoSelector', icon: Map, label: t('nav.geoSelector') },
    { id: 'run', icon: Play, label: t('nav.run') },
    { id: 'climate', icon: ThermometerSun, label: t('nav.climate') },
    { id: 'waterLevel', icon: Waves, label: t('nav.waterLevel') },
    { id: 'biodiversity', icon: Leaf, label: t('nav.biodiversity') },
    { id: 'ecosystem', icon: Trees, label: t('nav.ecosystem') },
    { id: 'satellite', icon: Globe2, label: t('nav.satellite') },
    { id: 'predictions', icon: BrainCircuit, label: t('nav.predictions') },
    { id: 'alerts', icon: BellRing, label: t('nav.alerts') },
    { id: 'export', icon: Download, label: t('nav.export') },
    { id: 'settings', icon: Settings, label: t('nav.settings') },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-header">
        <h1 className="sidebar-title">{t('app.title')}</h1>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${currentView === item.id ? 'active' : ''}`}
            onClick={() => {
              setCurrentView(item.id);
              if (window.innerWidth <= 768) toggleSidebar();
            }}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
