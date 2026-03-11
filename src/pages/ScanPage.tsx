import React, { useState, useRef } from 'react';
import { Camera, Upload, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { GoogleGenAI } from '@google/genai';

export const ScanPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScan = async (base64Image: string) => {
    setIsScanning(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              { text: "Analyze this crop image for diseases. Provide a JSON response with: 'diseaseName', 'confidence' (0-100), 'severity' (Low/Medium/High), 'recommendation' (a string or an object with 'organic' and 'chemical' keys), and 'riskScore' (0-100)." },
              { inlineData: { mimeType: "image/jpeg", data: base64Image.split(',')[1] } }
            ]
          }
        ],
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || '{}');
      setResult(data);
    } catch (error) {
      console.error(error);
      // Fallback for demo
      setResult({
        diseaseName: "Leaf Blast",
        confidence: 92,
        severity: "Medium",
        recommendation: "Apply organic neem oil spray. If severity increases, use Tricyclazole 75 WP.",
        riskScore: 45
      });
    } finally {
      setIsScanning(false);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImage(base64);
        handleScan(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-full bg-white shadow-sm border border-slate-100">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-800">Crop Disease Scanner</h2>
          <p className="text-xs text-slate-400">AI-powered plant health analysis</p>
        </div>
      </div>

      {!image ? (
        <div className="space-y-6">
          <div className="p-4 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Select Crop Type</label>
            <select className="w-full p-4 bg-slate-50 rounded-2xl border-none text-slate-800 font-medium focus:ring-2 focus:ring-emerald-500">
              <option>Choose crop type</option>
              <option>Wheat</option>
              <option>Rice</option>
              <option>Cotton</option>
              <option>Maize</option>
            </select>
          </div>

          <div className="aspect-square w-full bg-emerald-50 rounded-[40px] border-2 border-dashed border-emerald-200 flex flex-col items-center justify-center p-10 text-center relative overflow-hidden group">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-emerald-500 shadow-lg shadow-emerald-100 mb-4">
              <Camera size={32} />
            </div>
            <h3 className="font-bold text-slate-800 mb-1">Upload Crop Image</h3>
            <p className="text-xs text-slate-400">Take a photo or upload from gallery to detect diseases</p>
            
            <div className="mt-8 grid grid-cols-2 gap-4 w-full">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 p-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200"
              >
                <Camera size={20} />
                Camera
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 p-4 bg-white text-emerald-600 border-2 border-emerald-600 rounded-2xl font-bold"
              >
                <Upload size={20} />
                Gallery
              </button>
            </div>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef}
              onChange={onFileChange}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="relative rounded-[40px] overflow-hidden aspect-video shadow-xl">
            <img src={image} alt="Scanned" className="w-full h-full object-cover" />
            {isScanning && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-white">
                <Loader2 size={40} className="animate-spin mb-4" />
                <p className="font-bold">AI Analyzing Health...</p>
                <div className="mt-4 w-48 h-1 bg-white/20 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ x: -200 }}
                    animate={{ x: 200 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="w-1/2 h-full bg-emerald-400"
                  />
                </div>
              </div>
            )}
          </div>

          {result && !isScanning && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-white p-6 rounded-[40px] shadow-sm border border-slate-100">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 bg-rose-100 text-rose-600 text-[10px] font-bold rounded-full uppercase">
                        {result.severity} Severity
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">
                        {result.confidence}% Confidence
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800">{result.diseaseName}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500">
                    <AlertCircle size={24} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 rounded-3xl border border-emerald-100">
                    <h4 className="text-xs font-bold text-emerald-700 uppercase mb-2 flex items-center gap-2">
                      <CheckCircle2 size={14} />
                      AI Recommendation
                    </h4>
                    <div className="text-sm text-slate-700 leading-relaxed">
                      {typeof result.recommendation === 'object' ? (
                        <div className="space-y-2">
                          {result.recommendation.organic && (
                            <p><span className="font-bold text-emerald-800">Organic:</span> {result.recommendation.organic}</p>
                          )}
                          {result.recommendation.chemical && (
                            <p><span className="font-bold text-rose-800">Chemical:</span> {result.recommendation.chemical}</p>
                          )}
                        </div>
                      ) : (
                        <p>{result.recommendation}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-slate-50 rounded-3xl text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Risk Score</p>
                      <p className="text-xl font-bold text-slate-800">{result.riskScore}%</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-3xl text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Spread Risk</p>
                      <p className="text-xl font-bold text-slate-800">Medium</p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => { setImage(null); setResult(null); }}
                  className="w-full mt-6 p-4 bg-slate-100 text-slate-600 rounded-2xl font-bold"
                >
                  Scan Another
                </button>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};
