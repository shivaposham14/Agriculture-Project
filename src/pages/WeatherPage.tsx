import React, { useState } from 'react';
import { 
  CloudSun, 
  Droplets, 
  Wind, 
  Sun, 
  CloudRain, 
  ArrowLeft,
  RefreshCw,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const WeatherPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [isSyncing, setIsSyncing] = useState(false);

  const forecast = [
    { day: 'TODAY', temp: 25, low: 19, icon: CloudSun, active: true },
    { day: 'TOMORROW', temp: 30, low: 20, icon: Sun, active: false },
    { day: 'FRI', temp: 33, low: 24, icon: CloudRain, active: false },
    { day: 'SAT', temp: 31, low: 22, icon: Sun, active: false },
    { day: 'SUN', temp: 34, low: 25, icon: CloudRain, active: false },
    { day: 'MON', temp: 27, low: 21, icon: CloudRain, active: false },
    { day: 'TUE', temp: 25, low: 22, icon: CloudSun, active: false },
  ];

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 rounded-full bg-white shadow-sm border border-slate-100">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Weather</h2>
            <p className="text-xs text-slate-400">Online</p>
          </div>
        </div>
        <button 
          onClick={handleSync}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 text-sky-600 rounded-xl text-xs font-bold border border-sky-100"
        >
          <RefreshCw size={14} className={cn(isSyncing && "animate-spin")} />
          Sync Now
        </button>
      </div>

      <div className="bg-gradient-to-br from-sky-400 to-blue-600 p-8 rounded-[40px] text-white shadow-xl shadow-blue-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-10 -mt-10 blur-3xl" />
        
        <div className="relative z-10">
          <p className="text-sm font-bold opacity-80 mb-2">Wednesday, March 11</p>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-7xl font-black">25</span>
              <span className="text-2xl font-bold opacity-80">°C</span>
            </div>
            <div className="w-20 h-20 flex items-center justify-center">
              <CloudSun size={64} strokeWidth={1.5} />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 mt-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 text-center border border-white/20">
              <Droplets size={16} className="mx-auto mb-1 opacity-80" />
              <p className="text-[8px] font-bold uppercase opacity-60">Humidity</p>
              <p className="text-xs font-bold">65%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 text-center border border-white/20">
              <Wind size={16} className="mx-auto mb-1 opacity-80" />
              <p className="text-[8px] font-bold uppercase opacity-60">Wind</p>
              <p className="text-xs font-bold">12 km/h</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 text-center border border-white/20">
              <CloudRain size={16} className="mx-auto mb-1 opacity-80" />
              <p className="text-[8px] font-bold uppercase opacity-60">Rain</p>
              <p className="text-xs font-bold">10%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 text-center border border-white/20">
              <Sun size={16} className="mx-auto mb-1 opacity-80" />
              <p className="text-[8px] font-bold uppercase opacity-60">UV</p>
              <p className="text-xs font-bold">8</p>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800">7-Day Forecast</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Last Sync: {new Date().toLocaleTimeString()}
          </p>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
          {forecast.map((item, i) => (
            <motion.div
              key={i}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "min-w-[80px] p-4 rounded-3xl flex flex-col items-center text-center transition-all",
                item.active 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                  : "bg-white border border-slate-100 text-slate-800"
              )}
            >
              <span className={cn("text-[10px] font-bold uppercase mb-3", item.active ? "opacity-80" : "text-slate-400")}>
                {item.day}
              </span>
              <item.icon size={24} className="mb-3" />
              <p className="text-lg font-bold">{item.temp}°</p>
              <p className={cn("text-[10px] font-medium", item.active ? "opacity-60" : "text-slate-300")}>
                {item.low}°
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="p-6 bg-amber-50 rounded-[40px] border border-amber-100 flex gap-4 items-start">
        <div className="w-10 h-10 rounded-2xl bg-amber-500 flex items-center justify-center text-white shrink-0">
          <Calendar size={20} />
        </div>
        <div>
          <h4 className="font-bold text-amber-900 mb-1">Farming Advice</h4>
          <p className="text-xs text-amber-800/70 leading-relaxed">
            Ideal conditions for spraying fertilizer tomorrow. Avoid irrigation on Friday due to expected rainfall.
          </p>
        </div>
      </div>
    </div>
  );
};
