import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ScanPage } from './pages/ScanPage';
import { WeatherPage } from './pages/WeatherPage';
import { YieldPage } from './pages/YieldPage';
import { SoilHealthPage } from './pages/SoilHealthPage';
import { IrrigationPage } from './pages/IrrigationPage';
import { PestReportPage } from './pages/PestReportPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isOffline, setIsOffline] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage onNavigate={setActiveTab} />;
      case 'scan':
        return <ScanPage onBack={() => setActiveTab('home')} />;
      case 'weather':
        return <WeatherPage onBack={() => setActiveTab('home')} />;
      case 'yield':
        return <YieldPage onBack={() => setActiveTab('home')} />;
      case 'soil':
        return <SoilHealthPage onBack={() => setActiveTab('home')} />;
      case 'irrigation':
        return <IrrigationPage onBack={() => setActiveTab('home')} />;
      case 'pest':
        return <PestReportPage onBack={() => setActiveTab('home')} />;
      case 'settings':
        return (
          <SettingsPage 
            isOffline={isOffline} 
            setIsOffline={setIsOffline} 
            onBack={() => setActiveTab('home')} 
          />
        );
      default:
        return <HomePage onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      isOffline={isOffline}
    >
      {renderContent()}
    </Layout>
  );
}
