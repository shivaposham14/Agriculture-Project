import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Droplets, 
  Calendar, 
  Clock, 
  Zap,
  RefreshCw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const IrrigationPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const schedule = [
    { day: 'Today', time: '6:00 PM', duration: '45 mins', status: 'pending', type: 'AI Optimized' },
    { day: 'Friday', time: '6:30 AM', duration: '30 mins', status: 'upcoming', type: 'Scheduled' },
    { day: 'Sunday', time: '6:00 PM', duration: '45 mins', status: 'upcoming', type: 'AI Optimized' },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const handleDone = (index: number) => {
    alert(`Task ${index + 1} marked as complete!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 rounded-full bg-white shadow-sm border border-slate-100">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Irrigation</h2>
            <p className="text-xs text-slate-400">Synced: Never</p>
          </div>
        </div>
        <button 
          onClick={handleRefresh}
          className="p-2 bg-cyan-500 text-white rounded-xl shadow-lg shadow-cyan-100"
        >
          <RefreshCw size={20} className={cn(isRefreshing && "animate-spin")} />
        </button>
      </div>

      <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-8 rounded-[40px] text-white shadow-xl shadow-cyan-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-10 -mt-10 blur-3xl" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Zap size={16} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">AI Smart Schedule</p>
          </div>
          
          <h3 className="text-xl font-bold mb-6 leading-tight">
            Optimized 7-day plan based on localized weather patterns
          </h3>

          <button 
            onClick={handleRefresh}
            className="px-6 py-3 bg-white text-cyan-600 rounded-2xl font-bold text-xs shadow-lg"
          >
            REFRESH AI SCHEDULE
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-6 bg-white rounded-[40px] border border-slate-100 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-cyan-50 flex items-center justify-center text-cyan-500 mb-4">
            <Calendar size={20} />
          </div>
          <h4 className="text-2xl font-black text-slate-800">3</h4>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Tasks</p>
        </div>
        <div className="p-6 bg-white rounded-[40px] border border-slate-100 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 mb-4">
            <Droplets size={20} />
          </div>
          <h4 className="text-2xl font-black text-slate-800">7-Day</h4>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Coverage</p>
        </div>
      </div>

      <section>
        <h3 className="font-bold text-slate-800 mb-4">Upcoming Irrigation</h3>
        <div className="space-y-3">
          {schedule.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-5 bg-white rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center",
                  item.status === 'pending' ? "bg-amber-50 text-amber-500" : "bg-slate-50 text-slate-400"
                )}>
                  <Droplets size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h5 className="font-bold text-slate-800">{item.day}</h5>
                    <span className="px-1.5 py-0.5 bg-violet-100 text-violet-600 text-[8px] font-bold rounded uppercase">
                      {item.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-medium">
                    <span className="flex items-center gap-1"><Clock size={10} /> {item.time}</span>
                    <span className="flex items-center gap-1"><Zap size={10} /> {item.duration}</span>
                  </div>
                </div>
              </div>
              
              {item.status === 'pending' ? (
                <button 
                  onClick={() => handleDone(i)}
                  className="px-4 py-2 bg-emerald-500 text-white text-[10px] font-bold rounded-xl shadow-md shadow-emerald-100"
                >
                  DONE
                </button>
              ) : (
                <div className="w-8 h-8 rounded-full border-2 border-slate-100 flex items-center justify-center text-slate-200">
                  <CheckCircle2 size={16} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      <div className="p-6 bg-blue-50 rounded-[40px] border border-blue-100 flex gap-4 items-start">
        <div className="w-10 h-10 rounded-2xl bg-blue-500 flex items-center justify-center text-white shrink-0">
          <AlertCircle size={20} />
        </div>
        <div>
          <h4 className="font-bold text-blue-900 mb-1">Water Conservation Tip</h4>
          <p className="text-xs text-blue-800/70 leading-relaxed">
            Irrigating in the early morning or late evening reduces evaporation by up to 30%.
          </p>
        </div>
      </div>
    </div>
  );
};
