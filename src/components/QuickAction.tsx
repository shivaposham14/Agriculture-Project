import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface QuickActionProps {
  label: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  color?: string;
}

export const QuickAction: React.FC<QuickActionProps> = ({ label, description, icon, onClick, color = "bg-emerald-500" }) => {
  return (
    <motion.button
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="flex items-center gap-4 p-4 bg-white rounded-3xl shadow-sm border border-slate-100 text-left w-full group"
    >
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-100", color)}>
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">{label}</h4>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </motion.button>
  );
};
