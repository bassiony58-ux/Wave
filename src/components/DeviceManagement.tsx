import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings, Battery, Signal, ChevronRight, PlusCircle, Info, RefreshCw } from 'lucide-react';

export default function DeviceManagement() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md mx-auto shadow-xl">
      <header className="p-4 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md z-10 border-b border-slate-100">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-slate-700" />
        </button>
        <h2 className="text-lg font-bold text-slate-900">Device Management</h2>
        <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <Settings className="w-6 h-6 text-slate-700" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <div className="p-6 flex flex-col items-center">
          <div className="w-48 h-48 relative flex items-center justify-center mb-6">
            <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse" />
            <div className="absolute inset-4 bg-primary/10 rounded-full animate-pulse [animation-delay:0.5s]" />
            <div className="w-32 h-32 bg-white rounded-full shadow-xl flex items-center justify-center relative z-10">
              <img 
                src="https://picsum.photos/seed/device/200/200" 
                alt="Device" 
                className="w-24 h-24 object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-4 right-4 bg-green-500 w-4 h-4 rounded-full border-2 border-white shadow-sm" />
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mb-1">RespMonitor Pro</h3>
          <div className="flex items-center gap-2 text-green-500 font-medium mb-8">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            Connected
          </div>

          <div className="grid grid-cols-2 gap-4 w-full mb-8">
            <div className="bg-slate-50 rounded-2xl p-4 flex flex-col items-center border border-slate-100">
              <Battery className="w-8 h-8 text-primary mb-2" />
              <span className="text-2xl font-bold text-slate-900">85%</span>
              <span className="text-xs text-slate-500">Battery Level</span>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 flex flex-col items-center border border-slate-100">
              <Signal className="w-8 h-8 text-primary mb-2" />
              <span className="text-2xl font-bold text-slate-900">Strong</span>
              <span className="text-xs text-slate-500">Signal Strength</span>
            </div>
          </div>

          <div className="w-full space-y-4">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">Device Information</h4>
            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
              <InfoRow label="Firmware Version" value="v2.4.1" />
              <InfoRow label="Serial Number" value="RM-9842-XQ" />
              <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <RefreshCw className="w-5 h-5 text-orange-500" />
                  <span className="font-medium text-slate-700">Troubleshoot Device</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>

          <div className="mt-8 w-full">
            <button className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:bg-primary/90 transition-all">
              <PlusCircle className="w-5 h-5" />
              Pair New Device
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-slate-100 last:border-0">
      <div className="flex items-center gap-3">
        <Info className="w-5 h-5 text-slate-400" />
        <span className="text-slate-500 font-medium">{label}</span>
      </div>
      <span className="font-bold text-slate-900">{value}</span>
    </div>
  );
}
