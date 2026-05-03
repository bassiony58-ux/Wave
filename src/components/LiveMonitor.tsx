import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Wind, Activity, Download, StopCircle, Maximize2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LiveMonitor() {
  const navigate = useNavigate();
  const [points, setPoints] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPoints(prev => {
        const next = [...prev, Math.sin(Date.now() / 200) * 40 + 60 + Math.random() * 10];
        if (next.length > 50) return next.slice(1);
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const pathData = points.length > 0 
    ? `M 0 ${points[0]} ` + points.map((p, i) => `L ${(i / (points.length - 1)) * 400} ${p}`).join(' ')
    : '';

  return (
    <div className="flex flex-col px-4 py-6">
      <div className="flex flex-col items-center justify-center py-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-green-600 mb-4 shadow-sm">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight text-center">Status: CLEAR</h2>
        <p className="text-slate-500 mt-2 text-center text-sm font-medium">98% Confidence Percentage</p>
        <div className="mt-4 px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Live Analysis Active
        </div>
      </div>

      <div className="mt-6 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-semibold text-slate-900">Respiration Waveform</h3>
          <button className="text-primary hover:bg-primary/10 p-1.5 rounded-lg transition-colors">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
        
        <div className="w-full h-[180px] relative overflow-hidden bg-slate-50/50 rounded-lg">
          <svg className="w-full h-full" viewBox="0 0 400 150" preserveAspectRatio="none">
            <defs>
              <linearGradient id="waveGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#007bff" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#007bff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path 
              d={`${pathData} L 400 150 L 0 150 Z`} 
              fill="url(#waveGradient)" 
            />
            <path 
              d={pathData} 
              fill="none" 
              stroke="#007bff" 
              strokeWidth="3" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>
        
        <div className="flex justify-between mt-2 pt-2 border-t border-slate-100">
          {['0s', '1s', '2s', '3s', '4s', '5s'].map(t => (
            <span key={t} className="text-xs font-medium text-slate-500">{t}</span>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-center">
          <Wind className="w-5 h-5 text-slate-400 mb-2" />
          <p className="text-xs font-medium text-slate-500 mb-1">Resp. Rate</p>
          <p className="text-xl font-bold text-slate-900">24 <span className="text-sm font-normal text-slate-500">rpm</span></p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-center">
          <Activity className="w-5 h-5 text-slate-400 mb-2" />
          <p className="text-xs font-medium text-slate-500 mb-1">Wheeze Index</p>
          <p className="text-xl font-bold text-slate-900">Low</p>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button className="flex-1 bg-white border border-slate-200 text-slate-700 py-3 rounded-lg font-medium shadow-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
          <Download className="w-4 h-4" /> Log Data
        </button>
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex-1 bg-primary text-white py-3 rounded-lg font-medium shadow-md shadow-primary/30 hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
        >
          <StopCircle className="w-4 h-4" /> Stop Monitor
        </button>
      </div>
    </div>
  );
}
