import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Lock, Shield, HelpCircle, LogOut, ChevronRight, Star, CreditCard, ExternalLink } from 'lucide-react';

export default function Account() {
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
        <h2 className="text-lg font-bold text-slate-900">Account & Subscription</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <section className="p-6">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Profile</h3>
          <div className="space-y-1">
            <AccountRow icon={<User className="w-5 h-5" />} label="parent@example.com" sub="Email Address" />
            <AccountRow icon={<Lock className="w-5 h-5" />} label="Change Password" isLink />
          </div>
        </section>

        <section className="p-6 pt-0">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Subscription</h3>
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 relative overflow-hidden mb-4">
            <div className="absolute top-0 right-0 p-4">
              <div className="bg-primary text-white p-2 rounded-full shadow-lg">
                <Star className="w-4 h-4 fill-current" />
              </div>
            </div>
            <div className="mb-4">
              <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">Active</span>
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-1">Premium Family Plan</h4>
            <p className="text-slate-500 text-sm mb-6">Renews on Oct 24, 2024</p>
            
            <ul className="space-y-3 mb-6">
              <BenefitItem text="Unlimited Wheeze History" />
              <BenefitItem text="Multi-Child Support (Up to 4)" />
              <BenefitItem text="Advanced AI Doctor Reports" />
            </ul>

            <button className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-all">
              Manage Subscription
            </button>
          </div>

          <div className="space-y-1">
            <AccountRow icon={<RefreshCwIcon className="w-5 h-5" />} label="Restore Purchases" isLink />
            <AccountRow icon={<Shield className="w-5 h-5" />} label="Privacy Policy" isLink isExternal />
            <AccountRow icon={<HelpCircle className="w-5 h-5" />} label="Help & Support" isLink />
          </div>
        </section>

        <div className="px-6 py-4">
          <button 
            onClick={() => navigate('/')}
            className="w-full py-4 px-4 bg-red-50 text-red-600 rounded-xl font-bold border border-red-100 hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            Log Out
          </button>
          <p className="text-center text-[10px] text-slate-400 mt-4 font-medium">Version 2.4.1 (Build 842)</p>
        </div>
      </main>
    </div>
  );
}

function RefreshCwIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  );
}

function AccountRow({ icon, label, sub, isLink, isExternal }: { icon: React.ReactNode; label: string; sub?: string; isLink?: boolean; isExternal?: boolean }) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-slate-50 last:border-0">
      <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-slate-900 font-bold text-sm">{label}</p>
        {sub && <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{sub}</p>}
      </div>
      {isLink && (
        isExternal ? <ExternalLink className="w-4 h-4 text-slate-300" /> : <ChevronRight className="w-5 h-5 text-slate-300" />
      )}
    </div>
  );
}

function BenefitItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-2 text-slate-600 text-sm font-medium">
      <div className="w-4 h-4 bg-primary/20 rounded-full flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
      </div>
      {text}
    </li>
  );
}
