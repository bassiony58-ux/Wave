import React from 'react';

/**
 * Full-page phone frame around the real app (iframe) for browser-only “simulation”.
 * Open: /sim
 */
export default function DeviceSimulator() {
  const base = typeof window !== 'undefined' ? window.location.origin : '';
  const appUrl = `${base}/`;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gradient-to-b from-slate-500 to-slate-700 px-4 py-8">
      <div className="text-center text-white max-w-md">
        <h1 className="text-lg font-semibold tracking-tight">معاينة موبايل</h1>
        <p className="text-sm text-white/80 mt-1">
          التطبيق اللي جوّه الإطار هو نفس الموقع — من غير ما تحتاجي تليفون تاني.
        </p>
      </div>

      <div
        className="relative shrink-0 rounded-[2.75rem] border-[10px] border-slate-900 bg-slate-900 shadow-2xl overflow-hidden"
        style={{
          width: 'min(390px, 100vw - 2rem)',
          height: 'min(844px, 85vh)',
        }}
      >
        <div
          className="absolute top-3 left-1/2 z-10 h-7 w-[88px] -translate-x-1/2 rounded-full bg-black/90 pointer-events-none"
          aria-hidden
        />
        <iframe
          title="App mobile preview"
          src={appUrl}
          className="block h-full w-full border-0 bg-white"
        />
      </div>

      <p className="text-xs text-white/60 text-center max-w-sm">
        لو المعاينة صغيرة، كبّري نافذة المتصفح أو قللي الـ zoom.
      </p>
    </div>
  );
}
