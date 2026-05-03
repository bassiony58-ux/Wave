import React from 'react';
import { ArrowLeft, AlertTriangle, MapPin, Thermometer, Droplets, Wind, Flower2, Navigation } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Environmental() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center p-4 pb-2 justify-between sticky top-0 bg-white/90 backdrop-blur-md z-10 border-b border-slate-100">
        <button 
          onClick={() => navigate(-1)}
          className="flex size-12 shrink-0 items-center justify-center text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12 text-slate-900">Environmental Tracking</h2>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        {/* Alert Card */}
        <div className="p-4">
          <div className="flex items-stretch justify-between gap-4 rounded-xl bg-orange-50 border border-orange-100 p-4 shadow-sm">
            <div className="flex flex-col gap-2 flex-1">
              <div className="flex items-center gap-2">
                <AlertTriangle className="text-orange-600 w-5 h-5" />
                <p className="text-orange-800 text-base font-bold leading-tight">Low Humidity Alert</p>
              </div>
              <p className="text-orange-700 text-sm font-normal leading-relaxed">Wheezing increases with low humidity. Consider using a humidifier in the child's room tonight.</p>
            </div>
          </div>
        </div>

        {/* Location Context */}
        <div className="px-4 pb-2">
          <div className="flex items-center gap-2 text-slate-500">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">Seattle, WA</span>
            <span className="text-xs ml-auto">Updated 5 min ago</span>
          </div>
        </div>

        {/* Current Conditions Grid */}
        <div className="grid grid-cols-2 gap-3 p-4">
          <ConditionCard 
            icon={<Thermometer className="w-8 h-8 text-primary" />} 
            value="68°" 
            label="Current Temp" 
            sub="Feels like 66°" 
          />
          <ConditionCard 
            icon={<Droplets className="w-8 h-8 text-orange-500" />} 
            value="30%" 
            label="Humidity" 
            sub="Below optimal (40-60%)" 
            isAlert
          />
          <ConditionCard 
            icon={<Wind className="w-8 h-8 text-emerald-500" />} 
            value="Good" 
            label="Air Quality Index" 
            sub="AQI 42" 
          />
          <ConditionCard 
            icon={<Flower2 className="w-8 h-8 text-yellow-500" />} 
            value="Moderate" 
            label="Pollen Count" 
            sub="Tree & Grass" 
          />
        </div>

        {/* Map Area */}
        <div className="px-4 pb-4">
          <h3 className="text-lg font-bold leading-tight tracking-tight mb-3 text-slate-900">Air Quality Map</h3>
          <div className="w-full bg-slate-200 aspect-video rounded-xl relative flex items-center justify-center overflow-hidden shadow-sm">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOuemrRFKyHLH_gnw3NpZv7MGKtc_EEDriK7-5oKQm8P1b1vGTIa9ohD1PtI_Dhej9BrjpjHZAyM7UT7nY9plq_ikFi38apOAws5cIaQWOgKIa8VWIw5osnK8EVc1kThK4ggjpn56G7cTGHrCgVhwf5wXbaruVFFe2WfT9dJ-tZpf_ZQqT-bf_w0j1q7oiQaZ6-jV1P0TjOghAIc5xY3ej_bkhUOtw-hcn3puaH250XpOiUckLI2OZX0Gv_3VkHhmNYx0GrHy4nnI" 
              alt="Air Quality Map" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="bg-primary text-white text-xs px-2 py-1 rounded-full mb-1 shadow-md font-medium">Home</div>
              <MapPin className="text-primary w-8 h-8 drop-shadow-md fill-current" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function ConditionCard({ icon, value, label, sub, isAlert }: { icon: React.ReactNode; value: string; label: string; sub: string; isAlert?: boolean }) {
  return (
    <div className={`flex gap-3 rounded-xl border bg-white p-4 flex-col shadow-sm relative overflow-hidden ${isAlert ? 'border-orange-200' : 'border-slate-200'}`}>
      {isAlert && <div className="absolute top-0 left-0 w-1 h-full bg-orange-500" />}
      <div className="flex items-center justify-between">
        {icon}
        <span className="text-2xl font-bold text-slate-900">{value}</span>
      </div>
      <div className="flex flex-col gap-1 mt-2">
        <h2 className="text-sm font-medium leading-tight text-slate-500">{label}</h2>
        <p className={`text-xs font-normal ${isAlert ? 'text-orange-600' : 'text-slate-400'}`}>{sub}</p>
      </div>
    </div>
  );
}
