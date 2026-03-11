import React, { useState } from 'react';
import { 
  ArrowLeft, 
  TrendingUp, 
  Calendar, 
  Map as MapIcon, 
  Info,
  ChevronRight,
  Rocket,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const YieldPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [isPredicting, setIsPredicting] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);
  const [ndvi, setNdvi] = useState(75);

  const crops = ['Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Maize', 'Mustard'];
  const [selectedCrop, setSelectedCrop] = useState('Wheat');

  const handlePredict = () => {
    setIsPredicting(true);
    setTimeout(() => {
      setPrediction({
        estimatedYield: "2.4 Tons/Acre",
        marketPrice: "₹2,125 / Quintal",
        profitability: "High",
        harvestWindow: "April 15 - April 30",
        confidence: 88
      });
      setIsPredicting(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-full bg-white shadow-sm border border-slate-100">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-800">Yield Prediction</h2>
          <p className="text-xs text-slate-400">Harvest & Market Intelligence</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[40px] shadow-sm border border-slate-100 space-y-6">
        <section>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">Select Crop Type</label>
          <div className="grid grid-cols-3 gap-2">
            {crops.map(crop => (
              <button
                key={crop}
                onClick={() => setSelectedCrop(crop)}
                className={cn(
                  "p-3 rounded-xl text-xs font-bold transition-all",
                  selectedCrop === crop 
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-100" 
                    : "bg-slate-50 text-slate-500"
                )}
              >
                {crop}
              </button>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4">
          <section>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Land Size (Acres)</label>
            <input 
              type="number" 
              defaultValue={2}
              className="w-full p-4 bg-slate-50 rounded-2xl border-none text-slate-800 font-bold focus:ring-2 focus:ring-emerald-500"
            />
          </section>
          <section>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Sowing Date</label>
            <div className="relative">
              <input 
                type="date" 
                defaultValue="2026-03-11"
                className="w-full p-4 bg-slate-50 rounded-2xl border-none text-slate-800 font-bold focus:ring-2 focus:ring-emerald-500 pr-10"
              />
              <Calendar size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </section>
        </div>

        <section>
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Crop Health (NDVI)</label>
            <span className="text-xs font-bold text-emerald-600">{ndvi}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={ndvi}
            onChange={(e) => setNdvi(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
        </section>

        <button 
          onClick={handlePredict}
          disabled={isPredicting}
          className="w-full p-5 bg-emerald-700 text-white rounded-[24px] font-bold shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 hover:bg-emerald-800 transition-colors disabled:opacity-70"
        >
          {isPredicting ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Calculating...
            </>
          ) : (
            <>
              <Rocket size={20} />
              PREDICT YIELD
            </>
          )}
        </button>
      </div>

      {prediction && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className="bg-gradient-to-br from-violet-600 to-indigo-700 p-8 rounded-[40px] text-white shadow-xl shadow-indigo-200">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1">Estimated Yield</p>
                <h3 className="text-3xl font-black">{prediction.estimatedYield}</h3>
              </div>
              <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold">
                {prediction.confidence}% AI Confidence
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10">
                <p className="text-[8px] font-bold uppercase opacity-60 mb-1">Market Price</p>
                <p className="text-sm font-bold">{prediction.marketPrice}</p>
              </div>
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10">
                <p className="text-[8px] font-bold uppercase opacity-60 mb-1">Profitability</p>
                <p className="text-sm font-bold flex items-center gap-1">
                  {prediction.profitability}
                  <TrendingUp size={14} />
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white rounded-[40px] border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400">
                <Calendar size={24} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-tight">Harvest Window</h4>
                <p className="text-sm font-bold text-emerald-600">{prediction.harvestWindow}</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-slate-300" />
          </div>
        </motion.div>
      )}
    </div>
  );
};
