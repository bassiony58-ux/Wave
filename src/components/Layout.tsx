import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Home, History, Smartphone, User, Settings, AlertCircle, ArrowLeft, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightElement?: React.ReactNode;
}

export default function Layout({ children, title, showBack, onBack, rightElement }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isEmergency = location.pathname === '/emergency';

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md mx-auto shadow-xl relative overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && (
            <button 
              onClick={onBack || (() => navigate(-1))}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-slate-700" />
            </button>
          )}
          {title && <h1 className="text-lg font-bold tracking-tight text-slate-900">{title}</h1>}
        </div>
        {rightElement}
      </header>

      {/* Main Content */}
      <main className={cn("flex-1 overflow-y-auto pb-24", isEmergency && "pb-0")}>
        {children}
      </main>

      {/* Bottom Navigation */}
      {!isEmergency && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-40 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <NavItem to="/dashboard" icon={<Home className="w-6 h-6" />} label="Home" />
          <NavItem to="/history" icon={<History className="w-6 h-6" />} label="History" />
          <NavItem 
            to="/emergency" 
            icon={<AlertCircle className="w-6 h-6" />} 
            label="SOS" 
            isSpecial 
          />
          <NavItem to="/devices" icon={<Smartphone className="w-6 h-6" />} label="Devices" />
          <NavItem to="/account" icon={<User className="w-6 h-6" />} label="Account" />
        </nav>
      )}
    </div>
  );
}

function NavItem({ to, icon, label, isSpecial }: { to: string; icon: React.ReactNode; label: string; isSpecial?: boolean }) {
  return (
    <NavLink 
      to={to}
      className={({ isActive }) => cn(
        "flex flex-col items-center gap-1 transition-colors relative",
        isActive ? "text-primary" : "text-slate-400 hover:text-primary",
        isSpecial && "top-[-12px]"
      )}
    >
      {({ isActive }) => (
        <>
          {isSpecial ? (
            <div className={cn(
              "p-3 rounded-full border-2 shadow-lg transition-transform hover:scale-105",
              isActive ? "bg-red-50 border-red-100 text-red-600" : "bg-red-50 border-red-100 text-red-500"
            )}>
              {icon}
            </div>
          ) : (
            <>
              {isActive && <div className="absolute -top-3 w-8 h-1 bg-primary rounded-full" />}
              {icon}
            </>
          )}
          <span className={cn("text-[10px] font-medium tracking-wide", isSpecial && "mt-1")}>{label}</span>
        </>
      )}
    </NavLink>
  );
}
