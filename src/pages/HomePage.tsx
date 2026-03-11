import React, { useState } from 'react';
import { 
  Camera, 
  CloudRain, 
  CloudSun,
  TrendingUp, 
  Sprout, 
  Bug, 
  Thermometer, 
  Droplets,
  Wind,
  Sun,
  Map as MapIcon,
  Play
} from 'lucide-react';
import { RiskMeter } from '../components/RiskMeter';
import { SensorCard } from '../components/SensorCard';
import { QuickAction } from '../components/QuickAction';
import { AlertItem } from '../components/AlertItem';
import { Alert, CropRisk } from '../types';

export const HomePage: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const [risk] = useState<CropRisk>({
    level: 'high',
    score: 65,
    message: 'High Risk: Action needed soon',
    action: 'Pest outbreak detected in neighboring fields.'
  });

  const [alerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'pest',
      title: 'Pest Alert',
      message: 'Armyworm outbreak detected in your area. Check your crops immediately.',
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      isRead: false,
      voiceUrl: '#'
    },
    {
      id: '2',
      type: 'weather',
      title: 'Heavy Rain Expected',
      message: 'Expect heavy rainfall in the next 48 hours. Ensure proper drainage.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      isRead: true
    }
  ]);

  const handleDone = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert("Task marked as complete!");
  };

  return (
    <div className="space-y-6">
      <RiskMeter 
        score={risk.score} 
        level={risk.level} 
        message={risk.message} 
        onViewPrediction={() => onNavigate('yield')}
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <SensorCard 
          label="Crops" 
          value={3} 
          unit="" 
          status="safe" 
          icon={<Sprout className="text-emerald-500" />} 
        />
        <SensorCard 
          label="Health" 
          value={85} 
          unit="%" 
          status="safe" 
          icon={<TrendingUp className="text-blue-500" />} 
        />
        <SensorCard 
          label="Irrigation" 
          value={2} 
          unit="" 
          status="moderate" 
          icon={<Droplets className="text-sky-500" />} 
        />
        <SensorCard 
          label="Pest" 
          value={1} 
          unit="" 
          status="danger" 
          icon={<Bug className="text-rose-500" />} 
        />
      </div>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            Daily Farming Schedule
            <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
          </h3>
          <button className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Live Updates
          </button>
        </div>
        <div className="space-y-3">
          {alerts.map(alert => (
            <AlertItem key={alert.id} alert={alert} />
          ))}
          <div className="p-4 rounded-3xl border border-slate-100 bg-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-sky-50 flex items-center justify-center text-sky-500">
                <CloudRain size={18} />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-800">Today's Irrigation</h5>
                <p className="text-[10px] text-slate-400">Scheduled for 6:00 PM</p>
              </div>
            </div>
            <button 
              onClick={handleDone}
              className="px-3 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded-lg shadow-sm"
            >
              DONE
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-1 bg-emerald-500 rounded-full" />
          <h3 className="font-bold text-slate-800">Quick Actions</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <QuickAction 
            label="Scan Crop" 
            description="Detect diseases using AI camera"
            icon={<Camera size={24} />}
            onClick={() => onNavigate('scan')}
            color="bg-emerald-500"
          />
          <QuickAction 
            label="Weather" 
            description="7-day forecast & alerts"
            icon={<CloudSun size={24} />}
            onClick={() => onNavigate('weather')}
            color="bg-sky-500"
          />
          <QuickAction 
            label="Yield Prediction" 
            description="AI harvest & market intelligence"
            icon={<TrendingUp size={24} />}
            onClick={() => onNavigate('yield')}
            color="bg-violet-500"
          />
          <QuickAction 
            label="Soil Strength" 
            description="Real-time sensor data"
            icon={<Thermometer size={24} />}
            onClick={() => onNavigate('soil')}
            color="bg-amber-600"
          />
          <QuickAction 
            label="Report Pest" 
            description="Alert the village community"
            icon={<Bug size={24} />}
            onClick={() => onNavigate('pest')}
            color="bg-rose-500"
          />
          <QuickAction 
            label="Irrigation" 
            description="Smart watering schedule"
            icon={<Droplets size={24} />}
            onClick={() => onNavigate('irrigation')}
            color="bg-cyan-500"
          />
        </div>
      </section>

      <div className="py-10 text-center">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em]">
          AgriPredict AI Intelligence
        </p>
      </div>
    </div>
  );
};
