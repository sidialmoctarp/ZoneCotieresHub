// src/App.jsx
import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';

// Page Imports (to be created)
import DashboardOverview from './pages/DashboardOverview';
import GeoSelector from './pages/GeoSelector';
import RunConsole from './pages/RunConsole';
import ClimateConsole from './pages/ClimateConsole';
import WaterLevelConsole from './pages/WaterLevelConsole';
import BiodiversityConsole from './pages/BiodiversityConsole';
import EcosystemConsole from './pages/EcosystemConsole';
import SatelliteMap from './pages/SatelliteMap';
import PredictionConsole from './pages/PredictionConsole';
import AlertsConsole from './pages/AlertsConsole';
import ReportingExport from './pages/ReportingExport';

import { countries, coastalSites } from './data/mockData';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  
  // Global context for selected country and site
  const [globalContext, setGlobalContext] = useState({
    countryId: 2, // Mauritania as default
    siteId: 202 // Nouakchott as default
  });

  // Resolve active country and site objects
  const activeCountry = countries.find(c => c.id === globalContext.countryId);
  const activeSite = coastalSites.find(s => s.id === globalContext.siteId);

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  // Render correct view
  const renderView = () => {
    const props = { globalContext, setGlobalContext, activeCountry, activeSite };
    switch(currentView) {
      case 'dashboard': return <DashboardOverview {...props} />;
      case 'geoSelector': return <GeoSelector {...props} setCurrentView={setCurrentView} />;
      case 'run': return <RunConsole {...props} />;
      case 'climate': return <ClimateConsole {...props} />;
      case 'waterLevel': return <WaterLevelConsole {...props} />;
      case 'biodiversity': return <BiodiversityConsole {...props} />;
      case 'ecosystem': return <EcosystemConsole {...props} />;
      case 'satellite': return <SatelliteMap {...props} />;
      case 'predictions': return <PredictionConsole {...props} />;
      case 'alerts': return <AlertsConsole {...props} />;
      case 'export': return <ReportingExport {...props} />;
      case 'settings': return <div className="page-header"><h2 className="page-title">Paramètres</h2></div>;
      default: return <DashboardOverview {...props} />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isOpen={sidebarOpen} 
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
      />
      <div className="main-wrapper">
        <Topbar 
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
          theme={theme}
          toggleTheme={toggleTheme}
        />
        <main className="main-content">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default App;
