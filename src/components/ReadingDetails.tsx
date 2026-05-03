import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, AlertTriangle, Calendar, Clock, Activity, ChevronRight, Edit3, Trash2 } from 'lucide-react';

export default function ReadingDetails() {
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
        <h2 className="text-lg font-bold text-slate-900">Reading Details</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <div className="bg-slate-900 aspect-video relative flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <svg className="w-full h-full" viewBox="0 0 400 200">
              <path 
                d="M0 100 Q 50 20, 100 100 T 200 100 T 300 100 T 400 100" 
                fill="none" 
                stroke="#00D1FF" 
                strokeWidth="2"
                className="animate-[dash_2s_linear_infinite]"
              />
            </svg>
          </div>
          <div className="relative z-10 bg-red-500/20 px-3 py-1 rounded-full border border-red-500/50 flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-500 text-xs font-bold uppercase tracking-widest">Wheeze Region</span>
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <button className="p-2 bg-white/10 rounded-full backdrop-blur-sm text-white">
              <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" />
            </button>
            <span className="text-white text-xs font-medium">Playing</span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 p-4 bg-red-50 rounded-2xl border border-red-100 mb-8">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            <div className="flex-1">
              <h3 className="text-red-700 font-bold">Wheeze Detected</h3>
              <p className="text-red-600 text-xs">Mild wheezing detected in lower lungs.</p>
            </div>
          </div>

          <section className="space-y-4 mb-8">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Event Details</h4>
            <div className="grid grid-cols-2 gap-4">
              <DetailCard icon={<Calendar className="w-4 h-4" />} label="Date & Time" value="Oct 24, 10:30 AM" />
              <DetailCard icon={<Clock className="w-4 h-4" />} label="Duration" value="00:45s" />
              <DetailCard icon={<Activity className="w-4 h-4" />} label="Severity Score" value="7/10" isWarning />
              <DetailCard icon={<Activity className="w-4 h-4" />} label="Confidence" value="High (92%)" />
            </div>
          </section>

          <section className="space-y-4 mb-8">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Parent Observations</h4>
              <button className="text-primary text-xs font-bold flex items-center gap-1">
                <Edit3 className="w-3 h-3" />
                Edit
              </button>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Coughing started after playing outside. Seemed mildly short of breath. Used inhaler at 10:35 AM.
              </p>
              <div className="flex flex-wrap gap-2">
                <ObservationTag label="Post-activity" />
                <ObservationTag label="Shortness of breath" />
              </div>
            </div>
          </section>

          <div className="flex gap-3">
            <button className="flex-1 bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:bg-primary/90 transition-all">
              <Share2 className="w-5 h-5" />
              Share with Doctor
            </button>
            <button className="p-4 bg-red-50 text-red-500 rounded-xl border border-red-100 hover:bg-red-100 transition-colors">
              <Trash2 className="w-6 h-6" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function DetailCard({ icon, label, value, isWarning }: { icon: React.ReactNode; label: string; value: string; isWarning?: boolean }) {
  return (
    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
      <div className="flex items-center gap-2 text-slate-400 mb-1">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      </div>
      <span className={`text-sm font-bold ${isWarning ? 'text-orange-500' : 'text-slate-900'}`}>{value}</span>
    </div>
  );
}

function ObservationTag({ label }: { label: string }) {
  return (
    <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] font-bold text-slate-500">
      {label}
    </span>
  );
}
