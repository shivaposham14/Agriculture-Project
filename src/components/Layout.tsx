import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Camera, 
  CloudSun, 
  Droplets, 
  Settings, 
  User,
  Languages,
  Wifi,
  WifiOff
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOffline?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, isOffline = false }) => {
  const [greeting, setGreeting] = useState('Good Morning');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'scan', label: 'Scan', icon: Camera },
    { id: 'weather', label: 'Weather', icon: CloudSun },
    { id: 'irrigation', label: 'Irrigation', icon: Droplets },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-slate-900 font-sans pb-24">
      {/* Header */}
      <header className="bg-[#2E7D32] text-white pt-8 pb-16 px-6 rounded-b-[40px] shadow-lg shadow-emerald-900/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-400/10 rounded-full -ml-10 -mb-10 blur-2xl" />
        
        <div className="relative flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <User size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 leading-none mb-1">
                {greeting},
              </p>
              <h2 className="text-xl font-bold leading-none">Farmer Shiva</h2>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
              <Languages size={16} />
              <span className="text-xs font-bold">EN</span>
            </button>
            <div className={cn(
              "p-2 rounded-xl backdrop-blur-md border flex items-center justify-center",
              isOffline ? "bg-rose-500/20 border-rose-500/30 text-rose-200" : "bg-emerald-500/20 border-emerald-500/30 text-emerald-200"
            )}>
              {isOffline ? <WifiOff size={16} /> : <Wifi size={16} />}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 -mt-10 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-300",
              activeTab === item.id ? "text-emerald-600 scale-110" : "text-slate-400 hover:text-slate-600"
            )}
          >
            <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">
              {item.label}
            </span>
            {activeTab === item.id && (
              <motion.div 
                layoutId="nav-indicator"
                className="w-1 h-1 bg-emerald-600 rounded-full mt-0.5"
              />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
};
