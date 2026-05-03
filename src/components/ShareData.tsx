import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Link as LinkIcon, FileText, Mail, Copy, ChevronRight, CheckCircle2, Calendar, Filter, Send } from 'lucide-react';

export default function ShareData() {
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
        <h2 className="text-lg font-bold text-slate-900">Share Data</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <section className="p-6 space-y-6">
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <LinkIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Share via Temporary Link</h3>
                  <p className="text-[10px] text-slate-500 font-medium">Secure link to live health dashboard</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Link Expiration</label>
                <div className="flex gap-2">
                  {['24 Hours', '7 Days', '30 Days'].map((t) => (
                    <button 
                      key={t}
                      className={`flex-1 py-2 text-[10px] font-bold rounded-lg border transition-all ${t === '24 Hours' ? 'bg-primary text-white border-primary' : 'bg-white border-slate-200 text-slate-500'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <input 
                  type="text" 
                  readOnly 
                  value="https://med.app/share/x..." 
                  className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-4 pr-12 text-xs font-medium text-slate-500"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-primary font-bold text-xs px-2 py-1 hover:bg-primary/5 rounded">
                  Copy
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">Generate PDF Report</h3>
            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
              <ShareOption icon={<Calendar className="w-5 h-5" />} label="Date Range" value="Last 30 Days" />
              <ShareOption icon={<Filter className="w-5 h-5" />} label="Data to Include" value="Wheezing, SpO2, Notes" />
              <div className="p-4">
                <button className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                  <FileText className="w-5 h-5" />
                  Generate PDF
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">Direct Email to Doctor</h3>
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Doctor's Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="email" 
                    placeholder="dr.smith@clinic.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  />
                </div>
              </div>
              <button className="w-full py-3 text-primary font-bold flex items-center justify-center gap-2 hover:bg-primary/5 rounded-xl transition-all">
                <Send className="w-4 h-4" />
                Send via Email
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">Previously Shared</h3>
            <div className="space-y-3">
              <SharedHistoryItem name="Dr. Sarah Jenkins" date="Sent Oct 24, 2023" status="Active" />
              <SharedHistoryItem name="Link Share" date="Created Sep 15, 2023" status="Expired" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function ShareOption({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
      <div className="flex items-center gap-3">
        <div className="text-primary">{icon}</div>
        <span className="text-slate-700 font-medium text-sm">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-slate-400 text-xs">{value}</span>
        <ChevronRight className="w-4 h-4 text-slate-300" />
      </div>
    </button>
  );
}

function SharedHistoryItem({ name, date, status }: { name: string; date: string; status: 'Active' | 'Expired' }) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-400'}`}>
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-slate-900 text-sm">{name}</h4>
          <p className="text-[10px] text-slate-500 font-medium">{date}</p>
        </div>
      </div>
      <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest ${status === 'Active' ? 'bg-green-500 text-white' : 'bg-slate-300 text-slate-500'}`}>
        {status}
      </span>
    </div>
  );
}
