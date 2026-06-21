import React from "react";
import { Command, ShieldAlert } from "lucide-react";

interface AuthenticatedLayoutProps {
  children: React.ReactNode;
}

export function AuthenticatedLayout({ children }: AuthenticatedLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-[#c46210]/30 font-sans">
      <header className="h-16 border-b border-slate-900 bg-slate-950/40 backdrop-blur-md px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#c46210] flex items-center justify-center text-slate-100">
            <Command className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-mono tracking-widest font-extrabold text-[#c46210] block">CARSS</span>
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">SECURED CONTEXT</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500 border border-slate-900 px-2.5 py-1 rounded bg-[#c46210]/5 select-none">
          <ShieldAlert className="w-3.5 h-3.5 text-[#c46210]" />
          <span>LEVEL-5 CERTIFIED PIPELINE</span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8">
        {children}
      </main>

      <footer className="h-10 border-t border-slate-900 bg-slate-950/20 px-6 flex items-center justify-between text-[9px] font-mono text-slate-600 select-none">
        <span>CONSTITUTION: VOLUME 1 IDENTITY CONTEXT</span>
        <span>GRADE A+ AUDITED</span>
      </footer>
    </div>
  );
}
