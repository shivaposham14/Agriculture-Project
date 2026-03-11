import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface RiskMeterProps {
  score: number; // 0 to 100
  level: 'low' | 'medium' | 'high';
  message: string;
  onViewPrediction?: () => void;
}

export const RiskMeter: React.FC<RiskMeterProps> = ({ score, level, message, onViewPrediction }) => {
  const getColor = () => {
    if (level === 'low') return 'bg-emerald-500';
    if (level === 'medium') return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getTextColor = () => {
    if (level === 'low') return 'text-emerald-700';
    if (level === 'medium') return 'text-amber-700';
    return 'text-rose-700';
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl shadow-sm border border-emerald-100">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className={cn("text-xl font-bold capitalize", getTextColor())}>
            {level} Risk
          </h3>
          <p className="text-slate-500 text-sm">{message}</p>
        </div>
        <div className="text-4xl font-black text-slate-800">
          {score}%
        </div>
      </div>
      
      <div className="relative h-4 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn("absolute top-0 left-0 h-full rounded-full", getColor())}
        />
        {/* Gradient background for the bar */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 opacity-20 pointer-events-none" />
      </div>
      
      <div className="mt-4 flex justify-end">
        <button 
          onClick={onViewPrediction}
          className="text-xs font-bold text-emerald-700 uppercase tracking-wider hover:underline"
        >
          View AI Yield Prediction →
        </button>
      </div>
    </div>
  );
};
