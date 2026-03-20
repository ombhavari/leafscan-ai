import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, ArrowRight, Leaf, ShieldAlert } from 'lucide-react';
import { useScanHistory } from '../hooks/useScanHistory';

export default function Dashboard() {
  const { history } = useScanHistory();
  const recentScans = history.slice(0, 3);

  return (
    <div className="p-6 pb-32">
      {/* Welcome Banner */}
      <div className="glass-panel p-6 mb-8 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Hello, Plant Lover! 🌱</h2>
          <p className="text-gray-600 mb-6 font-medium">Let's keep your plants healthy and thriving.</p>
          <Link to="/scan" className="glass-button w-full">
            <Camera className="w-5 h-5" />
            <span>Scan a Plant Now</span>
          </Link>
        </div>
        <div className="absolute -right-8 -bottom-8 opacity-10">
          <Leaf className="w-48 h-48" />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="flex justify-between items-end mb-4">
        <h3 className="text-lg font-bold text-gray-800">Recent Scans</h3>
        {history.length > 3 && (
          <Link to="/history" className="text-sm text-leaf-600 font-bold flex items-center hover:underline">
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        )}
      </div>

      {history.length === 0 ? (
        <div className="glass-panel p-8 text-center flex flex-col items-center justify-center text-gray-400">
          <ShieldAlert className="w-12 h-12 mb-3 opacity-20" />
          <p className="text-gray-500 font-medium">No scans yet. Start by scanning a leaf!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {recentScans.map((scan) => (
            <div key={scan.id} className="glass-panel p-4 flex gap-4 items-center transition-all hover:scale-[1.02]">
              <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 border border-white/50 shadow-inner">
                {scan.image ? (
                  <img src={scan.image} alt="scanned leaf" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><Leaf className="w-6 h-6 text-gray-300" /></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-gray-800 truncate">{scan.disease}</h4>
                <p className="text-xs text-gray-500 font-medium truncate mt-0.5">{new Date(scan.date).toLocaleDateString()}</p>
              </div>
              <div className="text-xs font-bold text-leaf-700 bg-leaf-100/80 border border-leaf-200 px-2 py-1 rounded-full shadow-sm">
                {scan.confidence}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
