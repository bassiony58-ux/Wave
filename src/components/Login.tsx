import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Lock, Fingerprint, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md mx-auto shadow-xl">
      <header className="p-4 flex items-center">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-slate-700" />
        </button>
      </header>

      <main className="flex-1 px-8 pt-12">
        <div className="flex flex-col items-center mb-12">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <img 
              src="https://picsum.photos/seed/lungs/100/100" 
              alt="Lungs Icon" 
              className="w-12 h-12 text-primary"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h1>
          <p className="text-slate-500 text-center">Log in to track your child's respiratory health</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter your password"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <div className="flex justify-end">
              <button type="button" className="text-sm font-bold text-primary hover:underline">Forgot Password?</button>
            </div>
          </div>

          <button 
            type="button"
            onClick={() => navigate('/dashboard')}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all"
          >
            Log In
          </button>
        </form>

        <div className="mt-12 flex flex-col items-center">
          <button className="p-4 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors mb-8">
            <Fingerprint className="w-10 h-10 text-primary" />
          </button>
          
          <p className="text-slate-500">
            Don't have an account? <button onClick={() => navigate('/signup')} className="text-primary font-bold hover:underline">Sign Up</button>
          </p>
        </div>
      </main>
    </div>
  );
}
