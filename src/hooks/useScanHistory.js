import { useState } from 'react';

const STORAGE_KEY = 'leafscan_history';

export function useScanHistory() {
  const [history, setHistory] = useState(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error('Failed to load history', error);
      return [];
    }
  });

  const addScan = (scanResult, imageBase64) => {
    try {
      const newScan = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        image: imageBase64,
        ...scanResult
      };
      
      const updatedHistory = [newScan, ...history];
      setHistory(updatedHistory);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
      return newScan;
    } catch (error) {
      console.error('Error saving scan history', error);
      // Might fail if localStorage is full due to large base64 images
      return null;
    }
  };

  const clearHistory = () => {
    setHistory([]);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  return { history, addScan, clearHistory };
}
