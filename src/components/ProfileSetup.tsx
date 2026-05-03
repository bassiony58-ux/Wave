import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Calendar, User, ChevronDown } from 'lucide-react';

export default function ProfileSetup() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md mx-auto shadow-xl">
      <header className="p-4 flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-slate-700" />
        </button>
        <h2 className="text-lg font-bold text-slate-900">Add Child's Profile</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 px-8 pt-4 overflow-y-auto pb-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-mint-green">Step 2: Profile Details</span>
            <span className="text-sm text-slate-400">2/3</span>
          </div>
          <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-mint-green" />
          </div>
        </div>

        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center border-2 border-dashed border-slate-300">
              <User className="w-12 h-12 text-slate-300" />
            </div>
            <button className="absolute bottom-0 right-0 bg-mint-green p-2 rounded-full text-white shadow-md border-2 border-white">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm font-bold text-slate-700 mt-4">Upload Photo</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Child's Name</label>
            <input 
              type="text" 
              placeholder="Enter your child's name"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-4 focus:ring-2 focus:ring-mint-green/20 focus:border-mint-green transition-all outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Date of Birth</label>
            <div className="relative">
              <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="mm/dd/yyyy"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-4 focus:ring-2 focus:ring-mint-green/20 focus:border-mint-green transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Gender</label>
            <div className="flex gap-3">
              {['Male', 'Female', 'Other'].map((g) => (
                <button 
                  key={g}
                  type="button"
                  className={`flex-1 py-3 rounded-xl border font-medium transition-all ${g === 'Male' ? 'bg-mint-green border-mint-green text-white' : 'bg-white border-slate-200 text-slate-500'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Primary Medical Condition</label>
            <div className="relative">
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-4 focus:ring-2 focus:ring-mint-green/20 focus:border-mint-green transition-all outline-none appearance-none">
                <option>Select condition (optional)</option>
                <option>Asthma</option>
                <option>COPD</option>
                <option>Bronchitis</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="button"
              onClick={() => navigate('/dashboard')}
              className="w-full bg-mint-green hover:bg-mint-green/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-mint-green/20 transition-all"
            >
              Complete Registration
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
