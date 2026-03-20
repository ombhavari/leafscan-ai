import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Leaf, Camera, History } from 'lucide-react';

import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import ScanHistory from './components/ScanHistory';

const BottomNav = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm glass-panel py-3 px-6 flex justify-between items-center z-50">
      <Link to="/" className={`flex flex-col items-center transition-colors ${path === '/' ? 'text-leaf-600' : 'text-gray-400 hover:text-leaf-500'}`}>
        <Leaf className="w-6 h-6 mb-1" />
        <span className="text-[10px] font-medium">Home</span>
      </Link>
      
      {/* Floating Action Button (Scanner) */}
      <Link to="/scan" className="relative -top-8">
        <div className={`glass-button w-16 h-16 rounded-full flex items-center justify-center ${path === '/scan' ? 'ring-4 ring-leaf-100' : ''}`}>
          <Camera className="w-7 h-7" />
        </div>
      </Link>
      
      <Link to="/history" className={`flex flex-col items-center transition-colors ${path === '/history' ? 'text-leaf-600' : 'text-gray-400 hover:text-leaf-500'}`}>
        <History className="w-6 h-6 mb-1" />
        <span className="text-[10px] font-medium">History</span>
      </Link>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen relative max-w-md mx-auto bg-transparent overflow-x-hidden">
        {/* Header */}
        <header className="p-4 flex items-center justify-center gap-2 pt-8 z-10 relative">
          <div className="bg-white/80 backdrop-blur-sm p-2 rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)]">
            <Leaf className="w-6 h-6 text-leaf-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
            LeafScan<span className="text-leaf-500">.AI</span>
          </h1>
        </header>

        {/* Main Routing Area */}
        <main className="h-full relative z-0">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/scan" element={<Scanner />} />
            <Route path="/history" element={<ScanHistory />} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </Router>
  );
}

export default App;
