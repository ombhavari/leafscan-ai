import React, { useState, useRef } from 'react';
import { Camera, Image as ImageIcon, X, Loader2, CheckCircle, AlertTriangle, Focus } from 'lucide-react';
import { analyzePlantImage } from '../services/geminiService';
import { useScanHistory } from '../hooks/useScanHistory';
import { compressImage } from '../utils/imageCompression';
import SkeletonResult from './SkeletonResult';

export default function Scanner() {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const { addScan } = useScanHistory();
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const compressedBase64 = await compressImage(event.target.result, 1024, 0.8);
        setImage(compressedBase64);
      } catch (err) {
        console.error("Compression failed:", err);
        // Fallback to original image if compression fails
        setImage(event.target.result);
      }
      setResult(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!image) return;
    
    // Haptic Feedback: Scan initiated
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(50);
    }
    
    setAnalyzing(true);
    setError(null);

    // In a real production app, the frontend would not bundle the API key.
    // However, since this is a PWA that will run statically, we use environment variables.
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      setError("Missing VITE_GEMINI_API_KEY environment variable. Have you added it to `.env`?");
      setAnalyzing(false);
      return;
    }

    try {
      const data = await analyzePlantImage(image, apiKey);
      
      // Haptic Feedback: Scan Success
      if (window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate([100, 50, 100]);
      }
      
      setResult(data);
      addScan(data, image);
    } catch (err) {
      // Haptic Feedback: Scan Error
      if (window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate([200, 100, 200]);
      }
      setError(err.message || "Failed to analyze image. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="p-6 pb-32">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 px-1 tracking-tight">Scanner</h2>

      {!image ? (
        <div className="glass-panel p-8 min-h-[400px] flex flex-col items-center justify-center text-center gap-6 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border-2 border-white/60">
          <div className="relative w-28 h-28 flex items-center justify-center mb-2">
            <Focus className="absolute inset-0 w-full h-full text-leaf-300 animate-[spin_8s_linear_infinite] opacity-50" />
            <div className="absolute inset-0 w-full h-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full border border-leaf-400 opacity-20"></div>
            <div className="relative w-20 h-20 rounded-full bg-leaf-100 flex items-center justify-center text-leaf-500 shadow-inner z-10">
              <Camera className="w-10 h-10" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Take a photo or upload</h3>
            <p className="text-sm font-medium text-gray-500 mb-6">Tap to focus your camera when it opens for the best AI analysis.</p>
          </div>
          
          <input 
            type="file" 
            accept="image/*" 
            capture="environment" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleImageUpload}
          />
          
          <div className="flex gap-4 w-full">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="glass-button flex-1"
            >
              <Camera className="w-5 h-5" /> Camera / Upload
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="relative glass-panel rounded-2xl overflow-hidden shadow-[0_10px_30px_-5px_rgba(0,0,0,0.2)] border-2 border-white/60 bg-black">
            <button 
              onClick={reset}
              className="absolute top-3 right-3 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors z-10 shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={image} className="w-full aspect-[4/5] object-contain opacity-95" alt="Captured leaf" />
          </div>

          {!result && !error && !analyzing && (
            <button 
              onClick={handleAnalyze} 
              className="glass-button w-full py-4 text-lg font-bold shadow-leaf-500/40"
            >
              Identify Disease
            </button>
          )}

          {analyzing && <SkeletonResult />}

          {error && (
            <div className="glass-panel border-red-200 bg-red-50/90 p-5 flex gap-3 text-red-700 shadow-[0_8px_30px_-5px_rgba(239,68,68,0.2)]">
              <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-0.5" />
              <p className="text-sm font-medium leading-relaxed">{error}</p>
            </div>
          )}

          {result && (
            <div className="glass-panel p-6 border-t-4 border-t-leaf-500 shadow-xl bg-white/80">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 tracking-tight">{result.disease}</h3>
                  <div className="inline-flex mt-2 items-center gap-1.5 px-3 py-1 bg-leaf-100 text-leaf-700 rounded-full text-xs font-bold border border-leaf-200">
                    <CheckCircle className="w-3.5 h-3.5" /> {result.confidence} Confidence
                  </div>
                </div>
              </div>

              <div className="mb-6 bg-white/50 p-4 rounded-xl shadow-sm border border-gray-100">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Visual Symptoms</h4>
                <p className="text-gray-700 text-sm leading-relaxed font-medium">{result.symptoms}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 ml-1">Organic Treatment</h4>
                <ul className="space-y-3">
                  {result.treatment?.map((step, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-700 items-start">
                      <span className="bg-leaf-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold shadow-md">{idx + 1}</span>
                      <span className="leading-relaxed font-medium pt-0.5">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
