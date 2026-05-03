import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit3, Plus, Heart, AlertCircle, Pill, FileText, ChevronRight, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Profile() {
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
        <h2 className="text-lg font-bold text-slate-900">Child Profile</h2>
        <button className="text-primary font-bold text-sm">Edit</button>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <div className="p-6 flex flex-col items-center border-b border-slate-50">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl mb-4 relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC76r62nnNS7c0Q7NOFE8Z73kDpTjB61d8ah3_17PMmtJoNLq6zB7YVYLVwZktnkV-V-L_70QvHJrzdhaS2axt5cat19yEs1fIT4wEXX5X59W9Ly0-cEX-N54YqTCKBxIOg-mKzebdbp1-CEQ7b4N5wsKnjyyhTpqESsp1OXc7wELSm1W-fHzkeatqSDNty-3glfQqH3liMl5E_wVtoofdZLt3IoaJemE160mCqAAPgHNOpM6xgrTqkTpek7qEvXeKrgJrs-UvhbCg" 
              alt="Leo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 right-0 bg-mint-green w-4 h-4 rounded-full border-2 border-white shadow-sm" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-1">Leo</h3>
          <p className="text-slate-500 font-medium">5 years old • Male</p>
        </div>

        <div className="p-6 space-y-8">
          <section className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Medical Status</h4>
            <div className="grid grid-cols-2 gap-4">
              <StatusCard icon={<Heart className="w-4 h-4" />} label="Condition" value="Asthma" color="blue" />
              <StatusCard icon={<AlertCircle className="w-4 h-4" />} label="Allergies" value="Pollen, Dust" color="orange" />
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Current Medications</h4>
              <button 
                onClick={() => navigate('/meds')}
                className="text-primary text-xs font-bold flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                Add
              </button>
            </div>
            <div className="space-y-3">
              <MedicationItem name="Flovent HFA" dosage="2 puffs • 8:00 AM, 8:00 PM" />
              <MedicationItem name="Albuterol" dosage="2 puffs • As Needed" />
            </div>
          </section>

          <section className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Parent Notes</h4>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 relative group">
              <p className="text-slate-600 text-sm leading-relaxed">
                Leo's wheezing usually triggers after high physical activity or during cold weather. He responds well to Albuterol within 5-10 minutes.
              </p>
              <button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Edit3 className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </section>

          <section className="space-y-4 pt-4">
            <button 
              onClick={() => navigate('/share')}
              className="w-full flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:bg-slate-50 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="font-bold text-slate-700">Medical Reports</span>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300" />
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}

function StatusCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: 'blue' | 'orange' }) {
  const colorClasses = {
    blue: "bg-blue-50 border-blue-100 text-blue-600",
    orange: "bg-orange-50 border-orange-100 text-orange-600",
  }[color];

  return (
    <div className={cn("p-4 rounded-2xl border flex flex-col gap-2", colorClasses)}>
      <div className="flex items-center gap-2 opacity-60">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
      </div>
      <span className="text-sm font-bold text-slate-900">{value}</span>
    </div>
  );
}

function MedicationItem({ name, dosage }: { name: string; dosage: string }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
      <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-primary">
        <Pill className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <h5 className="font-bold text-slate-900 text-sm">{name}</h5>
        <p className="text-[10px] text-slate-500 font-medium">{dosage}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-300" />
    </div>
  );
}
