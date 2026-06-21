import React from "react";

interface PublicLayoutProps {
  children: React.ReactNode;
}

export function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-[#c46210]/30 select-none">
      <header className="h-16 border-b border-slate-900 bg-slate-950/40 backdrop-blur-md px-6 flex items-center justify-between">
        <span className="text-xs font-mono tracking-widest text-[#c46210] font-extrabold uppercase">
          CARSS Platform
        </span>
        <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider">
          PUBLIC GATEWAY
        </span>
      </header>
      
      <main className="flex-1 max-w-4xl w-full mx-auto p-6 md:p-8 flex items-center justify-center">
        {children}
      </main>

      <footer className="h-10 border-t border-slate-900 bg-slate-950/20 px-6 flex items-center justify-center text-[9px] font-mono text-slate-600">
        CARSS Operative System &bull; Level-100 SuperAdmin Infrastructure
      </footer>
    </div>
  );
}
