import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Clock, Trash2, ChevronRight, Save, Pill } from 'lucide-react';

export default function MedicationSchedule() {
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
        <h2 className="text-lg font-bold text-slate-900">New Reminder</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <div className="p-6 space-y-8">
          <section className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Medication Details</h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 ml-1">Medication Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., Albuterol"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                />
              </div>
              <div className="flex gap-4">
                <div className="flex-1 space-y-1">
                  <label className="text-xs font-bold text-slate-400 ml-1">Dosage</label>
                  <input 
                    type="text" 
                    placeholder="e.g., 2"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <label className="text-xs font-bold text-slate-400 ml-1">Unit</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none">
                    <option>Puffs</option>
                    <option>mg</option>
                    <option>ml</option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Schedule</h3>
            <div className="flex gap-2 mb-4">
              {['Daily', 'Specific Days', 'As Needed'].map((type) => (
                <button 
                  key={type}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${type === 'Daily' ? 'bg-primary/10 border-primary text-primary' : 'bg-white border-slate-200 text-slate-400'}`}
                >
                  {type}
                </button>
              ))}
            </div>
            
            <div className="space-y-3">
              <TimeRow time="08:00 AM" />
              <TimeRow time="08:00 PM" />
              <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-primary font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                <Plus className="w-5 h-5" />
                Add Time
              </button>
            </div>
          </section>

          <button className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:bg-primary/90 transition-all">
            <Save className="w-5 h-5" />
            Save Reminder
          </button>

          <section className="space-y-4 pt-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Active Reminders</h3>
            <div className="space-y-3">
              <ReminderCard name="Flovent HFA" dosage="2 puffs • 8:00 AM, 8:00 PM" icon={<Pill className="text-blue-500" />} />
              <ReminderCard name="Albuterol" dosage="2 puffs • As Needed" icon={<Pill className="text-orange-500" />} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function TimeRow({ time }: { time: string }) {
  return (
    <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
      <Clock className="w-5 h-5 text-slate-400" />
      <span className="flex-1 font-bold text-slate-700">{time}</span>
      <button className="p-2 text-slate-300 hover:text-red-500 transition-colors">
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
}

function ReminderCard({ name, dosage, icon }: { name: string; dosage: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
      <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-xl">
        {icon}
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-slate-900">{name}</h4>
        <p className="text-xs text-slate-500 font-medium">{dosage}</p>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" defaultChecked />
        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
      </label>
    </div>
  );
}
