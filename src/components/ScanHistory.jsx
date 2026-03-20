import React from 'react';
import { Trash2, Leaf, Calendar } from 'lucide-react';
import { useScanHistory } from '../hooks/useScanHistory';

export default function ScanHistory() {
  const { history, clearHistory } = useScanHistory();

  return (
    <div className="p-6 pb-32">
      <div className="flex justify-between items-center mb-6 px-1">
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Scan History</h2>
        {history.length > 0 && (
          <button 
            onClick={clearHistory}
            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors active:scale-95"
            title="Clear History"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="glass-panel p-10 text-center flex flex-col items-center justify-center text-gray-400 mt-10 border-dashed border-2">
          <Leaf className="w-16 h-16 mb-4 opacity-30" />
          <h3 className="text-lg font-bold text-gray-600 mb-2">No history found</h3>
          <p className="text-sm font-medium">Your past scans will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((scan) => (
            <div key={scan.id} className="glass-panel p-5 flex flex-col transition-all hover:shadow-lg border border-white/70">
              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 shadow-inner border border-black/5">
                  {scan.image ? (
                    <img src={scan.image} alt="scanned leaf" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><Leaf className="w-8 h-8 text-gray-300" /></div>
                  )}
                </div>
                <div className="flex-1 min-w-0 flex flex-col py-0.5">
                  <h4 className="font-bold text-gray-800 text-lg leading-tight line-clamp-1">{scan.disease}</h4>
                  <div className="flex items-center text-xs text-gray-500 font-medium mt-1 mb-auto">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 opacity-70" />
                    {new Date(scan.date).toLocaleDateString()} at {new Date(scan.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                  <div className="inline-flex w-fit items-center text-xs font-bold text-leaf-700 bg-leaf-100/80 px-2 py-0.5 rounded-full mt-2 border border-leaf-200 shadow-sm">
                    {scan.confidence} Match
                  </div>
                </div>
              </div>
              
              {(scan.symptoms || scan.treatment) && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  {scan.symptoms && (
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed font-medium">
                      <span className="font-bold text-gray-700">Symptoms:</span> {scan.symptoms}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
