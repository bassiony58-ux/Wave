import React from 'react';
import { ArrowLeft, Bell, AlertTriangle, Timer, Globe, Moon, ChevronRight, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-100">
        <button 
          onClick={() => navigate(-1)}
          className="text-slate-900 flex size-12 shrink-0 items-center justify-center hover:bg-slate-50 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-slate-900 text-xl font-semibold leading-tight flex-1 text-center pr-12">Settings</h1>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <section className="mt-2">
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider px-4 pb-2 pt-6">Notifications & Alerts</h3>
          <div className="flex flex-col border-y border-slate-100 bg-white">
            <SettingToggle icon={<Bell className="w-5 h-5" />} label="Push Notifications" defaultChecked />
            <SettingToggle icon={<AlertTriangle className="w-5 h-5" />} label="Critical Alerts Only" />
          </div>
        </section>

        <section className="mt-2">
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider px-4 pb-2 pt-6">Alert Sensitivity</h3>
          <div className="flex flex-col border-y border-slate-100 bg-white p-4">
            <p className="text-sm text-slate-500 mb-4">Adjust how quickly the app notifies you of detected wheezing or abnormal breathing patterns.</p>
            <div className="px-2">
              <input 
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary" 
                max="3" min="1" type="range" defaultValue="2"
              />
              <div className="flex justify-between text-xs font-medium text-slate-500 mt-2">
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-2">
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider px-4 pb-2 pt-6">Monitoring Preferences</h3>
          <div className="flex flex-col border-y border-slate-100 bg-white">
            <SettingLink 
              icon={<Timer className="w-5 h-5" />} 
              label="Recording Interval" 
              sub="Every 30 minutes" 
            />
          </div>
        </section>

        <section className="mt-2">
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider px-4 pb-2 pt-6">App Preferences</h3>
          <div className="flex flex-col border-y border-slate-100 bg-white">
            <SettingLink 
              icon={<Globe className="w-5 h-5" />} 
              label="Language" 
              sub="English" 
            />
            <SettingToggle icon={<Moon className="w-5 h-5" />} label="Dark Mode" />
          </div>
        </section>

        <section className="mt-2 mb-6">
          <div className="px-4 py-6">
            <button className="w-full py-3 px-4 bg-red-50 text-red-600 rounded-xl font-medium border border-red-100 hover:bg-red-100 transition-colors text-center flex items-center justify-center gap-2">
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

function SettingToggle({ icon, label, defaultChecked }: { icon: React.ReactNode; label: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = React.useState(defaultChecked);
  return (
    <div className="flex items-center gap-4 px-4 min-h-[64px] justify-between border-b border-slate-100 last:border-0">
      <div className="flex items-center gap-4">
        <div className="text-primary flex items-center justify-center rounded-full bg-primary/10 shrink-0 w-10 h-10">
          {icon}
        </div>
        <p className="text-slate-900 text-base font-medium leading-normal flex-1 truncate">{label}</p>
      </div>
      <div className="shrink-0">
        <label className={`relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none p-0.5 transition-all ${checked ? 'bg-primary justify-end' : 'bg-slate-200 justify-start'}`}>
          <div className="h-[27px] w-[27px] rounded-full bg-white shadow-sm transition-all" />
          <input 
            className="invisible absolute" 
            type="checkbox" 
            checked={checked} 
            onChange={() => setChecked(!checked)} 
          />
        </label>
      </div>
    </div>
  );
}

function SettingLink({ icon, label, sub }: { icon: React.ReactNode; label: string; sub: string }) {
  return (
    <button className="flex items-center gap-4 px-4 min-h-[64px] justify-between border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors w-full text-left">
      <div className="flex items-center gap-4">
        <div className="text-primary flex items-center justify-center rounded-full bg-primary/10 shrink-0 w-10 h-10">
          {icon}
        </div>
        <div className="flex flex-col">
          <p className="text-slate-900 text-base font-medium leading-normal">{label}</p>
          <p className="text-slate-500 text-xs">{sub}</p>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-400" />
    </button>
  );
}
