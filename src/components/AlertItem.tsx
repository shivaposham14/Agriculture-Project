import React from 'react';
import { motion } from 'motion/react';
import { Bell, Volume2, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '../lib/utils';
import { Alert } from '../types';

interface AlertItemProps {
  alert: Alert;
  onPlayVoice?: (url: string) => void;
}

export const AlertItem: React.FC<AlertItemProps> = ({ alert, onPlayVoice }) => {
  const getBgColor = () => {
    switch (alert.type) {
      case 'pest': return 'bg-rose-50 border-rose-100';
      case 'weather': return 'bg-sky-50 border-sky-100';
      case 'irrigation': return 'bg-indigo-50 border-indigo-100';
      case 'market': return 'bg-emerald-50 border-emerald-100';
    }
  };

  const getIconColor = () => {
    switch (alert.type) {
      case 'pest': return 'text-rose-500';
      case 'weather': return 'text-sky-500';
      case 'irrigation': return 'text-indigo-500';
      case 'market': return 'text-emerald-500';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn("p-4 rounded-3xl border flex gap-4 items-start relative overflow-hidden", getBgColor())}
    >
      <div className={cn("mt-1", getIconColor())}>
        <Bell size={20} fill="currentColor" fillOpacity={0.2} />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <h5 className="font-bold text-slate-800 text-sm uppercase tracking-tight">
            {alert.title}
          </h5>
          <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
            <Clock size={10} />
            {formatDistanceToNow(alert.timestamp)} ago
          </span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed mb-3">
          {alert.message}
        </p>
        
        {alert.voiceUrl && (
          <button 
            onClick={() => onPlayVoice?.(alert.voiceUrl!)}
            className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase hover:text-slate-800 transition-colors"
          >
            <Volume2 size={14} />
            Play Voice Alert
          </button>
        )}
      </div>
      
      {!alert.isRead && (
        <div className="absolute top-4 right-4 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
      )}
    </motion.div>
  );
};
