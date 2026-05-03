import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingDown, FileDown, Wind, Activity, PawPrint, ChevronRight, Share2, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const DATA = [
  { name: 'Mon', value: 2 },
  { name: 'Tue', value: 1 },
  { name: 'Wed', value: 4 },
  { name: 'Thu', value: 2 },
  { name: 'Fri', value: 12 },
  { name: 'Sat', value: 3 },
  { name: 'Sun', value: 1 },
];

export default function Reports() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Weekly');

  return (
    <div className="flex flex-col bg-slate-900 min-h-full text-white">
      {/* Tabs */}
      <div className="flex p-4 gap-2 sticky top-0 bg-slate-900/90 backdrop-blur-md z-10">
        {['Daily', 'Weekly', 'Monthly'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
              activeTab === tab ? "bg-white/10 text-white border border-white/20" : "text-slate-500"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <main className="p-6 space-y-8">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Wheezing Frequency</h3>
            <button 
              onClick={() => navigate('/share')}
              className="p-2 bg-white/10 rounded-full text-primary"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
          
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Episodes</p>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black">12</span>
              <div className="flex items-center gap-1 px-2 py-0.5 bg-mint-green/20 text-mint-green rounded-full text-[10px] font-bold">
                <TrendingDown className="w-3 h-3" />
                15% vs last week
              </div>
            </div>
          </div>

          <div className="h-48 w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }} 
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === 'Fri' ? '#00D1FF' : '#334155'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Peak Hours</h3>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Night time dominant</span>
          </div>
          
          <div className="space-y-4">
            <PeakHourRow label="12 AM - 6 AM" percentage={75} color="bg-red-500" />
            <PeakHourRow label="6 AM - 12 PM" percentage={15} color="bg-yellow-500" />
            <PeakHourRow label="12 PM - 6 PM" percentage={5} color="bg-mint-green" />
            <PeakHourRow label="6 PM - 12 AM" percentage={5} color="bg-mint-green" />
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Top Triggers</h3>
          <div className="flex flex-wrap gap-2">
            <TriggerTag icon={<Wind className="w-4 h-4" />} label="Cold Air" />
            <TriggerTag icon={<Activity className="w-4 h-4" />} label="Exercise" />
            <TriggerTag icon={<PawPrint className="w-4 h-4" />} label="Pet Dander" />
          </div>
        </section>

        <button className="w-full bg-white/5 border border-white/10 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all mt-8">
          <FileDown className="w-5 h-5" />
          Download Full Report
        </button>
      </main>
    </div>
  );
}

function PeakHourRow({ label, percentage, color }: { label: string; percentage: number; color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
        <span className="text-slate-400">{label}</span>
        <span className="text-white">{percentage}%</span>
      </div>
      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn("h-full rounded-full", color)} 
        />
      </div>
    </div>
  );
}

function TriggerTag({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-slate-300">
      <div className="text-primary">{icon}</div>
      {label}
    </div>
  );
}
