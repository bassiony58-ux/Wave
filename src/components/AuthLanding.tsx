import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';

export default function AuthLanding() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md mx-auto shadow-xl">
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div className="w-48 h-48 bg-slate-100 rounded-full flex items-center justify-center mb-12 relative overflow-hidden">
          <img 
            src="https://picsum.photos/seed/family/400/400" 
            alt="Peace of Mind" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
          <div className="absolute top-4 right-4 bg-mint-green p-2 rounded-full shadow-sm">
            <Heart className="w-4 h-4 text-white fill-current" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-4 text-center">Peace of Mind</h1>
        <p className="text-slate-500 text-center mb-12 leading-relaxed">
          Rest easy knowing your child's lung health is continuously monitored and supported by our advanced tracking system.
        </p>

        <div className="w-full space-y-4">
          <button 
            onClick={() => navigate('/signup')}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all"
          >
            Sign Up
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="w-full bg-white border border-slate-200 text-slate-700 font-bold py-4 rounded-xl hover:bg-slate-50 transition-all"
          >
            Log In
          </button>
        </div>
      </div>
      
      <div className="p-8 text-center">
        <div className="flex justify-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-slate-200" />
          <div className="w-6 h-2 rounded-full bg-primary" />
          <div className="w-2 h-2 rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
