import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Battery, ChevronRight, Plus, Wind, Bot, AlertTriangle, X, CheckCircle2, User, Heart, Bluetooth, PlusCircle, Users } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const navigate = useNavigate();
  const [isWheezing, setIsWheezing] = useState(false);
  const [showProfileSwitcher, setShowProfileSwitcher] = useState(false);

  return (
    <div className="flex flex-col gap-6 p-4 pb-24">
      {/* Profile Switcher Modal */}
      <AnimatePresence>
        {showProfileSwitcher && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfileSwitcher(false)}
              className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[32px] z-50 p-6 pb-12 shadow-2xl max-w-md mx-auto"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8" />
              <h3 className="text-xl font-bold text-slate-900 mb-6">Switch Profile</h3>
              <div className="space-y-4 mb-8">
                <ProfileItem name="Leo" status="Normal" active />
                <ProfileItem name="Maya" status="Wheezing Detected" isWarning />
              </div>
              <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-primary font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                <Plus className="w-5 h-5" />
                Add New Child
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Status Section */}
      <div className="flex flex-col items-center justify-center py-8 relative">
        <button 
          onClick={() => setIsWheezing(!isWheezing)}
          className="absolute top-0 right-0 p-2 bg-slate-100 rounded-full text-slate-400 hover:text-primary transition-colors"
        >
          <Activity className="w-4 h-4" />
        </button>

        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Pulsating Rings */}
          <motion.div 
            animate={{ scale: [1, 1.2], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={cn("absolute inset-0 rounded-full border-4", isWheezing ? "border-red-500/20" : "border-mint-green/20")}
          />
          <motion.div 
            animate={{ scale: [1, 1.4], opacity: [0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className={cn("absolute inset-0 rounded-full border-2", isWheezing ? "border-red-500/10" : "border-mint-green/10")}
          />
          
          {/* Main Status Circle */}
          <Link to="/monitor">
            <div className={cn(
              "w-52 h-52 rounded-full flex flex-col items-center justify-center text-white shadow-2xl relative z-10 transition-colors duration-500",
              isWheezing ? "bg-red-500 shadow-red-500/30" : "bg-mint-green shadow-mint-green/30"
            )}>
              {isWheezing ? <AlertTriangle className="w-10 h-10 mb-2" /> : <Heart className="w-10 h-10 mb-2 fill-current" />}
              <span className="text-3xl font-black tracking-tighter">{isWheezing ? "WHEEZING" : "NORMAL"}</span>
              <span className="text-xs font-bold opacity-80 uppercase tracking-widest">{isWheezing ? "DETECTED" : "Breathing Steady"}</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Device Status */}
      <div className="flex items-center justify-between bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center">
            <Wind className="w-5 h-5 text-slate-400" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Last Reading</p>
            <p className="text-sm font-bold text-slate-700">10 mins ago</p>
          </div>
        </div>
        <div className="h-8 w-px bg-slate-100" />
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center">
            <Bluetooth className="w-5 h-5 text-mint-green" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">RespBand Mini</p>
            <p className="text-sm font-bold text-slate-700">Connected <span className="text-mint-green">(85%)</span></p>
          </div>
        </div>
      </div>

      {/* Today's Overview */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Today's Overview</h3>
        <div className="grid grid-cols-2 gap-4">
          <OverviewCard 
            icon={<AlertTriangle className="w-5 h-5 text-orange-500" />} 
            value="2" 
            label="Minor Events" 
            color="orange"
          />
          <OverviewCard 
            icon={<Activity className="w-5 h-5 text-primary" />} 
            value="24 bpm" 
            label="Avg. Respiration" 
            color="blue"
          />
        </div>
      </div>

      {/* Primary Action */}
      <button 
        onClick={() => navigate('/meds')}
        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all"
      >
        <PlusCircle className="w-5 h-5" />
        Log Symptom / Medication
      </button>

      {/* Quick Links */}
      <div className="grid grid-cols-2 gap-4">
        <QuickLink 
          icon={<Bot className="w-6 h-6" />} 
          label="AI Assistant" 
          onClick={() => navigate('/assistant')}
        />
        <QuickLink 
          icon={<Wind className="w-6 h-6" />} 
          label="Environment" 
          onClick={() => navigate('/environmental')}
        />
      </div>

      {/* Profile Switcher Trigger */}
      <button 
        onClick={() => setShowProfileSwitcher(true)}
        className="flex items-center justify-center gap-2 text-slate-400 font-medium py-2 hover:text-primary transition-colors"
      >
        <User className="w-4 h-4" />
        Switch Profile
      </button>
    </div>
  );
}

function OverviewCard({ icon, value, label, color }: { icon: React.ReactNode; value: string; label: string; color: string }) {
  const colorClasses = {
    orange: "bg-orange-50 border-orange-100",
    blue: "bg-blue-50 border-blue-100",
  }[color as 'orange' | 'blue'];

  return (
    <div className={cn("p-4 rounded-2xl border flex flex-col gap-2", colorClasses)}>
      <div className="flex items-center justify-between">
        {icon}
        <ChevronRight className="w-4 h-4 text-slate-300" />
      </div>
      <div>
        <p className="text-2xl font-black text-slate-900">{value}</p>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}

function QuickLink({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-2 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-all"
    >
      <div className="text-primary">{icon}</div>
      <span className="text-xs font-bold text-slate-700">{label}</span>
    </button>
  );
}

function ProfileItem({ name, status, active, isWarning }: { name: string; status: string; active?: boolean; isWarning?: boolean }) {
  return (
    <div className={cn(
      "flex items-center justify-between p-4 rounded-2xl border transition-all",
      active ? "bg-primary/5 border-primary" : "bg-slate-50 border-slate-100"
    )}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img src={`https://picsum.photos/seed/${name}/100/100`} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div>
          <h4 className="font-bold text-slate-900">{name}</h4>
          <p className={cn("text-[10px] font-bold uppercase tracking-wider", isWarning ? "text-red-500" : "text-mint-green")}>
            {status}
          </p>
        </div>
      </div>
      {active && <CheckCircle2 className="w-5 h-5 text-primary" />}
    </div>
  );
}
