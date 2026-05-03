import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Lock, Eye, EyeOff, ChevronRight } from 'lucide-react';

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md mx-auto shadow-xl">
      <header className="p-4 flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-slate-700" />
        </button>
        <h2 className="text-lg font-bold text-slate-900">Create Your Account</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 px-8 pt-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-mint-green">Step 1: Account Details</span>
            <span className="text-sm text-slate-400">1/3</span>
          </div>
          <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="w-1/3 h-full bg-mint-green" />
          </div>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Enter your full name"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-mint-green/20 focus:border-mint-green transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-mint-green/20 focus:border-mint-green transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Create Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Create a strong password"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-mint-green/20 focus:border-mint-green transition-all outline-none"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-xs text-slate-400 ml-1">Password must be at least 8 characters</p>
          </div>

          <div className="pt-8">
            <button 
              type="button"
              onClick={() => navigate('/profile-setup')}
              className="w-full bg-mint-green hover:bg-mint-green/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-mint-green/20 transition-all flex items-center justify-center gap-2"
            >
              Continue
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-500">
            Already have an account? <button onClick={() => navigate('/login')} className="text-mint-green font-bold hover:underline">Log In</button>
          </p>
        </div>
      </main>
    </div>
  );
}
