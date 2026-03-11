import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, 
  Bug, 
  Map as MapIcon, 
  Camera, 
  Send,
  AlertTriangle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const PestReportPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [isReporting, setIsReporting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasPhoto, setHasPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const pests = ['Armyworm', 'Locust', 'Aphids', 'Whitefly', 'Stem Borer', 'Other'];

  const handleReport = () => {
    setIsReporting(true);
    setTimeout(() => {
      setIsReporting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handlePhoto = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = () => {
    setHasPhoto(true);
    alert("Photo attached successfully!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-full bg-white shadow-sm border border-slate-100">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-800">Pest Outbreak Map</h2>
          <p className="text-xs text-slate-400">Community safety & monitoring</p>
        </div>
      </div>

      <div className="aspect-video bg-slate-100 rounded-[40px] border border-slate-200 relative overflow-hidden shadow-inner">
        {/* Mock Map */}
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/800/450')] opacity-20 grayscale" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <motion.div 
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-12 h-12 bg-rose-500/20 rounded-full flex items-center justify-center"
            >
              <div className="w-3 h-3 bg-rose-600 rounded-full shadow-lg shadow-rose-200" />
            </motion.div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap bg-white px-2 py-1 rounded-lg shadow-sm border border-slate-100">
              <p className="text-[8px] font-black text-rose-600 uppercase">Armyworm Area</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 right-4">
          <div className="relative">
            <div className="w-8 h-8 bg-rose-500/10 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-rose-500 rounded-full" />
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap bg-white px-2 py-1 rounded-lg shadow-sm border border-slate-100">
              <p className="text-[8px] font-black text-rose-600 uppercase">Locust Sighting</p>
            </div>
          </div>
        </div>

        <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md p-3 rounded-2xl border border-white/40 shadow-sm">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Active Alerts</p>
          <p className="text-lg font-black text-rose-600">2</p>
        </div>
      </div>

      {!isSuccess ? (
        <div className="bg-white p-6 rounded-[40px] shadow-sm border border-slate-100 space-y-6">
          <h3 className="font-bold text-slate-800">Report Outbreak</h3>
          
          <section>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Pest Type</label>
            <select className="w-full p-4 bg-slate-50 rounded-2xl border-none text-slate-800 font-bold focus:ring-2 focus:ring-rose-500">
              <option>Select Pest</option>
              {pests.map(p => <option key={p}>{p}</option>)}
            </select>
          </section>

          <section>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Upload Evidence (Optional)</label>
            <button 
              onClick={handlePhoto}
              className={cn(
                "w-full p-8 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-colors",
                hasPhoto ? "bg-emerald-50 border-emerald-200 text-emerald-500" : "bg-rose-50 border-rose-100 text-rose-400"
              )}
            >
              <Camera size={32} className="mb-2" />
              <span className="text-xs font-bold">{hasPhoto ? "Photo Attached" : "Take Photo"}</span>
            </button>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef}
              onChange={onFileChange}
            />
          </section>

          <button 
            onClick={handleReport}
            disabled={isReporting}
            className="w-full p-5 bg-rose-600 text-white rounded-[24px] font-bold shadow-lg shadow-rose-200 flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isReporting ? "Sending Alert..." : "SEND COMMUNITY ALERT"}
            {!isReporting && <Send size={20} />}
          </button>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-emerald-50 p-8 rounded-[40px] border border-emerald-100 text-center"
        >
          <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-emerald-100">
            <CheckCircle2 size={40} />
          </div>
          <h3 className="text-xl font-bold text-emerald-900 mb-2">Report Submitted!</h3>
          <p className="text-sm text-emerald-800/70 leading-relaxed mb-8">
            Your report has been sent to the village agent and neighboring farmers. Thank you for helping the community.
          </p>
          <button 
            onClick={() => setIsSuccess(false)}
            className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-md"
          >
            Back to Map
          </button>
        </motion.div>
      )}

      <div className="p-6 bg-slate-50 rounded-[40px] border border-slate-100 flex gap-4 items-start">
        <div className="w-10 h-10 rounded-2xl bg-slate-400 flex items-center justify-center text-white shrink-0">
          <Info size={20} />
        </div>
        <div>
          <h4 className="font-bold text-slate-800 mb-1">How it works</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Reports are verified by AI and local agents before being broadcasted as IVR/SMS alerts to all farmers in a 5km radius.
          </p>
        </div>
      </div>
    </div>
  );
};
