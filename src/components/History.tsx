import React from 'react';
import { CheckCircle2, AlertTriangle, Info, ChevronDown, Calendar, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const HISTORY_DATA = [
  {
    date: 'Today',
    events: [
      {
        id: '1',
        time: '8:00 AM',
        title: 'Normal Breathing',
        description: 'Resting peacefully. No signs of wheezing detected.',
        status: 'normal'
      }
    ]
  },
  {
    date: 'Yesterday',
    events: [
      {
        id: '2',
        time: '9:30 PM',
        title: 'Wheezing Detected',
        description: 'Moderate wheezing sound detected during sleep.',
        status: 'severe',
        tags: ['Inhaler Administered']
      },
      {
        id: '3',
        time: '8:00 AM',
        title: 'Normal Breathing',
        description: 'Morning check. Clear airways.',
        status: 'normal'
      }
    ]
  },
  {
    date: 'Oct 12, 2023',
    events: [
      {
        id: '4',
        time: '10:15 PM',
        title: 'Mild Wheezing',
        description: 'Slight irregularity noticed after playing outside.',
        status: 'mild'
      }
    ]
  }
];

export default function HistoryScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col bg-white min-h-full">
      {/* Filters */}
      <div className="flex gap-3 p-4 overflow-x-auto scrollbar-hide border-b border-slate-100 sticky top-0 bg-white/90 backdrop-blur-md z-10">
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-4 shadow-sm">
          <span className="text-sm font-medium">Last 7 Days</span>
          <ChevronDown className="w-4 h-4" />
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-100 text-slate-700 px-4 hover:bg-slate-200 transition-colors">
          <span className="text-sm font-medium">Last 30 Days</span>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-100 text-slate-700 px-4 hover:bg-slate-200 transition-colors">
          <span className="text-sm font-medium">Custom Range</span>
          <Calendar className="w-4 h-4" />
        </button>
      </div>

      {/* Timeline */}
      <div className="px-4 py-6">
        {HISTORY_DATA.map((group) => (
          <div key={group.date} className="mb-8">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 ml-12">
              {group.date}
            </h3>
            <div className="space-y-0">
              {group.events.map((event) => (
                <HistoryItem 
                  key={event.id} 
                  {...event} 
                  onClick={() => navigate('/reading-details')} 
                />
              ))}
            </div>
          </div>
        ))}
        <div className="text-center py-8">
          <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">End of history</p>
        </div>
      </div>
    </div>
  );
}

function HistoryItem({ time, title, description, status, tags, onClick }: any) {
  const statusConfig = {
    normal: { icon: <CheckCircle2 className="w-5 h-5" />, color: "text-mint-green", bg: "bg-mint-green/10", border: "border-mint-green/20" },
    mild: { icon: <AlertTriangle className="w-5 h-5" />, color: "text-orange-500", bg: "bg-orange-50", border: "border-orange-100" },
    severe: { icon: <AlertTriangle className="w-5 h-5" />, color: "text-red-500", bg: "bg-red-50", border: "border-red-100" },
  }[status as 'normal' | 'mild' | 'severe'];

  return (
    <div className="flex gap-4 group cursor-pointer" onClick={onClick}>
      <div className="flex flex-col items-center">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 w-10 text-right">{time}</div>
        <div className="w-px flex-1 bg-slate-100 group-last:hidden" />
      </div>
      <div className="flex-1 pb-8">
        <div className={cn(
          "rounded-2xl p-4 border shadow-sm transition-all hover:shadow-md active:scale-[0.98]",
          statusConfig.bg,
          statusConfig.border
        )}>
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <div className={statusConfig.color}>{statusConfig.icon}</div>
              <h4 className="font-bold text-slate-900">{title}</h4>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">
            {description}
          </p>
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag: string) => (
                <span key={tag} className="px-2 py-1 bg-white/50 border border-slate-200/50 text-slate-500 rounded-md text-[10px] font-bold uppercase tracking-widest">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
