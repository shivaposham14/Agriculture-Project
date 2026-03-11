import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Thermometer, 
  Droplets, 
  FlaskConical, 
  Zap, 
  Sprout,
  Info,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const SoilHealthPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedCrop, setSelectedCrop] = useState('Wheat');
  const [sensors, setSensors] = useState({
    moisture: 45,
    ph: 6.5,
    nitrogen: 20,
    phosphorus: 15,
    potassium: 30,
    temp: 24,
    ec: 1.2
  });

  const crops = [
    { name: 'Wheat', icon: '🌾' },
    { name: 'Rice', icon: '🍚' },
    { name: 'Maize', icon: '🌽' },
    { name: 'Cotton', icon: '☁️' },
    { name: 'Sugarcane', icon: '🌱' },
    { name: 'Tomato', icon: '🍅' },
    { name: 'Mustard', icon: '🌸' },
  ];

  const sensorMetrics = [
    { id: 'moisture', label: 'Moisture', value: sensors.moisture, unit: '%', icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-50', range: [30, 60] },
    { id: 'ph', label: 'pH Level', value: sensors.ph, unit: '', icon: FlaskConical, color: 'text-emerald-500', bg: 'bg-emerald-50', range: [6.0, 7.5] },
    { id: 'temp', label: 'Soil Temperature', value: sensors.temp, unit: '°C', icon: Thermometer, color: 'text-orange-500', bg: 'bg-orange-50', range: [15, 30] },
    { id: 'ec', label: 'Conductivity (EC)', value: sensors.ec, unit: 'mS/cm', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50', range: [0.8, 2.0] },
  ];

  const getStatus = (val: number, range: number[]) => {
    if (val < range[0]) return { label: 'Low', color: 'text-rose-500', bg: 'bg-rose-50' };
    if (val > range[1]) return { label: 'High', color: 'text-rose-500', bg: 'bg-rose-50' };
    return { label: 'Optimal', color: 'text-emerald-500', bg: 'bg-emerald-50' };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-full bg-white shadow-sm border border-slate-100">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-800">Soil Strength</h2>
          <p className="text-xs text-slate-400">Soil Sensors</p>
        </div>
      </div>

      <section>
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">Target Crop</label>
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
          {crops.map(crop => (
            <button
              key={crop.name}
              onClick={() => setSelectedCrop(crop.name)}
              className={cn(
                "min-w-[80px] p-4 rounded-3xl flex flex-col items-center gap-2 transition-all",
                selectedCrop === crop.name 
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" 
                  : "bg-white border border-slate-100 text-slate-800"
              )}
            >
              <span className="text-2xl">{crop.icon}</span>
              <span className="text-[10px] font-bold uppercase tracking-tighter">{crop.name}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="space-y-4">
        {sensorMetrics.map(metric => {
          const status = getStatus(metric.value, metric.range);
          return (
            <div key={metric.id} className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", metric.bg, metric.color)}>
                  <metric.icon size={24} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{metric.label}</h4>
                  <p className="text-2xl font-black text-slate-900">
                    {metric.value}<span className="text-sm font-bold text-slate-400 ml-1">{metric.unit}</span>
                  </p>
                </div>
              </div>
              <div className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase", status.bg, status.color)}>
                {status.label}
              </div>
            </div>
          );
        })}
      </div>

      <section className="bg-white p-6 rounded-[40px] border border-slate-100 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <FlaskConical size={18} className="text-emerald-500" />
          NPK Analysis
        </h3>
        <div className="space-y-6">
          {[
            { label: 'Nitrogen (N)', value: sensors.nitrogen, color: 'bg-blue-500', desc: 'Growth & Leaf Health' },
            { label: 'Phosphorus (P)', value: sensors.phosphorus, color: 'bg-violet-500', desc: 'Root & Flower Development' },
            { label: 'Potassium (K)', value: sensors.potassium, color: 'bg-amber-500', desc: 'Overall Resilience' },
          ].map((item, i) => (
            <div key={i}>
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="text-xs font-bold text-slate-800">{item.label}</p>
                  <p className="text-[10px] text-slate-400">{item.desc}</p>
                </div>
                <span className="text-sm font-black text-slate-800">{item.value} mg/kg</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.value / 50) * 100}%` }}
                  className={cn("h-full rounded-full", item.color)}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="p-6 bg-emerald-50 rounded-[40px] border border-emerald-100 flex gap-4 items-start">
        <div className="w-10 h-10 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shrink-0">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <h4 className="font-bold text-emerald-900 mb-1">AI Soil Advice</h4>
          <p className="text-xs text-emerald-800/70 leading-relaxed">
            Soil pH is slightly acidic. Consider adding a small amount of lime to balance for {selectedCrop}. Nitrogen levels are optimal for current growth stage.
          </p>
        </div>
      </div>
    </div>
  );
};
