import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Phone, MapPin, Navigation, Clock, AlertTriangle, ChevronRight, Timer, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Emergency() {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(600); // 10 minutes
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md mx-auto shadow-xl">
      <header className="p-4 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md z-10 border-b border-slate-100">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-slate-700" />
        </button>
        <h2 className="text-lg font-bold text-slate-900">Emergency Protocol</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <div className="p-6 bg-red-50 border-b border-red-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white animate-pulse">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-red-600 tracking-tight">Respiratory Emergency</h1>
              <p className="text-red-500 text-xs font-medium">Follow these steps immediately if your child is experiencing severe respiratory distress.</p>
            </div>
          </div>
          
          <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-red-600/30 flex items-center justify-center gap-3 transition-all">
            <Phone className="w-6 h-6 fill-current" />
            Call Emergency Services
          </button>
        </div>

        <div className="p-6">
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Immediate Steps</h3>
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full">
                <Timer className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-bold text-slate-700">{formatTime(timer)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <StepCard 
                number="1" 
                title="Sit Upright" 
                description="Sit the child upright to help open their airways. Do not let them lie flat." 
                active
              />
              <StepCard 
                number="2" 
                title="Administer Inhaler" 
                description="Give 2-6 puffs of the rescue inhaler (Albuterol) using the spacer. Wait 1 minute between puffs." 
              />
              <StepCard 
                number="3" 
                title="Monitor Breathing" 
                description="Watch for chest retractions, nasal flaring, or pale/blue lips. If symptoms worsen, proceed to hospital immediately." 
              />
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Nearest Pediatric ER</h3>
            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="h-40 bg-slate-200 relative">
                <img 
                  src="https://picsum.photos/seed/map/600/400" 
                  alt="Map" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <MapPin className="w-8 h-8 text-red-600 fill-current" />
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900">Children's Hospital ER</h4>
                  <p className="text-xs text-slate-500">2.4 miles away • 8 min drive</p>
                </div>
                <button className="p-3 bg-primary text-white rounded-xl shadow-md">
                  <Navigation className="w-5 h-5" />
                </button>
              </div>
            </div>
          </section>

          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
            <Info className="w-5 h-5 text-blue-500 shrink-0" />
            <p className="text-xs text-blue-700 leading-relaxed font-medium">
              Your doctor's asthma action plan is automatically shared with emergency responders when you call through this app.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function StepCard({ number, title, description, active }: { number: string; title: string; description: string; active?: boolean }) {
  return (
    <div className={cn(
      "flex gap-4 p-4 rounded-2xl border transition-all",
      active ? "bg-white border-primary shadow-md" : "bg-slate-50 border-slate-100"
    )}>
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0",
        active ? "bg-primary text-white" : "bg-slate-200 text-slate-500"
      )}>
        {number}
      </div>
      <div>
        <h4 className={cn("font-bold mb-1", active ? "text-slate-900" : "text-slate-700")}>{title}</h4>
        <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
