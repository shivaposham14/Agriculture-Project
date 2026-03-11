import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface SensorCardProps {
  label: string;
  value: string | number;
  unit: string;
  status: 'safe' | 'moderate' | 'danger';
  icon: React.ReactNode;
}

export const SensorCard: React.FC<SensorCardProps> = ({ label, value, unit, status, icon }) => {
  const getStatusColors = () => {
    switch (status) {
      case 'safe': return 'bg-emerald-50 border-emerald-100 text-emerald-700';
      case 'moderate': return 'bg-amber-50 border-amber-100 text-amber-700';
      case 'danger': return 'bg-rose-50 border-rose-100 text-rose-700';
    }
  };

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "p-5 rounded-3xl border flex flex-col items-center justify-center text-center transition-colors",
        getStatusColors()
      )}
    >
      <div className="mb-2 opacity-80">{icon}</div>
      <div className="text-2xl font-bold mb-1">
        {value}<span className="text-sm ml-0.5 font-medium">{unit}</span>
      </div>
      <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">
        {label}
      </div>
    </motion.div>
  );
};
