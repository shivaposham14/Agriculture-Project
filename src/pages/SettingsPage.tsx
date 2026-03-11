import React from 'react';
import { 
  User, 
  Languages, 
  Wifi, 
  WifiOff, 
  Bell, 
  ShieldCheck, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  Smartphone,
  Info,
  TrendingUp
} from 'lucide-react';
import { cn, AGRICULTURE_TERMS } from '../lib/utils';

interface SettingsPageProps {
  isOffline: boolean;
  setIsOffline: (val: boolean) => void;
  onBack: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ isOffline, setIsOffline, onBack }) => {
  const menuItems = [
    { label: 'Profile Settings', icon: User, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Language (English)', icon: Languages, color: 'text-violet-500', bg: 'bg-violet-50' },
    { label: 'Notifications', icon: Bell, color: 'text-rose-500', bg: 'bg-rose-50' },
    { label: 'Privacy & Security', icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Help & Support', icon: HelpCircle, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  const handleMenuClick = (label: string) => {
    alert(`${label} feature coming soon!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-[24px] bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
          <User size={32} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Farmer Shiva</h2>
          <p className="text-xs text-slate-400">ID: AP-2026-8842</p>
        </div>
      </div>

      <section className="bg-white rounded-[40px] p-2 border border-slate-100 shadow-sm">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center",
              isOffline ? "bg-rose-50 text-rose-500" : "bg-emerald-50 text-emerald-500"
            )}>
              {isOffline ? <WifiOff size={24} /> : <Wifi size={24} />}
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">Offline Mode</h4>
              <p className="text-[10px] text-slate-400">Use app without internet</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOffline(!isOffline)}
            className={cn(
              "w-14 h-8 rounded-full relative transition-colors duration-300",
              isOffline ? "bg-rose-500" : "bg-slate-200"
            )}
          >
            <div className={cn(
              "absolute top-1 w-6 h-6 bg-white rounded-full transition-all duration-300 shadow-sm",
              isOffline ? "left-7" : "left-1"
            )} />
          </button>
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">App Settings</h3>
        {menuItems.map((item, i) => (
          <button 
            key={i}
            onClick={() => handleMenuClick(item.label)}
            className="w-full p-4 bg-white rounded-3xl border border-slate-100 flex items-center justify-between group hover:border-emerald-200 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", item.bg, item.color)}>
                <item.icon size={20} />
              </div>
              <span className="text-sm font-bold text-slate-700 group-hover:text-emerald-700">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </button>
        ))}
      </section>

      <section className="bg-white rounded-[40px] p-6 border border-slate-100 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Info size={18} className="text-emerald-500" />
          Agricultural Glossary
        </h3>
        <div className="space-y-4">
          {AGRICULTURE_TERMS.slice(0, 4).map((item, i) => (
            <div key={i} className="pb-4 border-b border-slate-50 last:border-0 last:pb-0">
              <h5 className="text-xs font-bold text-emerald-700 mb-1">{item.term}</h5>
              <p className="text-[10px] text-slate-500 leading-relaxed">{item.definition}</p>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
          View Full Glossary
        </button>
      </section>

      <section className="bg-white rounded-[40px] p-6 border border-slate-100 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-violet-500" />
          Impact & Revenue Model
        </h3>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 bg-violet-50 rounded-2xl">
            <p className="text-[8px] font-bold text-violet-600 uppercase mb-1">Target Loss Reduction</p>
            <p className="text-sm font-black text-violet-900">20%</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-2xl">
            <p className="text-[8px] font-bold text-emerald-600 uppercase mb-1">Income Increase</p>
            <p className="text-sm font-black text-emerald-900">15%</p>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-[10px] text-slate-500 leading-relaxed">
            • Subscription: ₹30–₹50/month<br/>
            • Government & Insurance Partnerships<br/>
            • Marketplace Commissions
          </p>
        </div>
      </section>

      <button 
        onClick={() => alert("Logging out...")}
        className="w-full p-5 bg-rose-50 text-rose-600 rounded-[24px] font-bold flex items-center justify-center gap-2 mt-8"
      >
        <LogOut size={20} />
        Logout
      </button>

      <div className="text-center pb-8">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">AgriPredict v1.0.4 (Stable)</p>
      </div>
    </div>
  );
};
