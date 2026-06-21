import React from "react";
import { ShieldAlert, AlertCircle } from "lucide-react";

interface ErrorLayoutProps {
  title?: string;
  errorMessage?: string;
  actionButton?: React.ReactNode;
}

export function ErrorLayout({ title = "CONSTITUTIONAL FAULT", errorMessage = "Undefined operational breach occurred in the pipeline flow.", actionButton }: ErrorLayoutProps) {
  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col justify-between selection:bg-red-950/40 select-none">
      <header className="h-16 border-b border-red-950 bg-black px-6 flex items-center gap-2 select-none">
        <ShieldAlert className="w-5 h-5 text-red-500 animate-pulse" />
        <span className="text-xs font-mono font-extrabold tracking-widest text-red-500 uppercase">
          ANTIGRAVITY DEFENSE SHIELD
        </span>
      </header>

      <main className="flex-1 w-full max-w-xl mx-auto p-6 md:p-8 flex flex-col items-center justify-center text-center gap-6">
        <div className="w-16 h-16 rounded-full bg-red-950/30 border border-red-900 flex items-center justify-center text-red-500">
          <AlertCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-lg font-mono font-extrabold tracking-wider text-red-400">
            {title}
          </h1>
          <p className="text-xs text-slate-400 font-mono tracking-wide max-w-md mx-auto leading-relaxed">
            {errorMessage}
          </p>
        </div>

        {actionButton && <div className="mt-2">{actionButton}</div>}
      </main>

      <footer className="h-10 border-t border-red-950 bg-[#0d0202] px-6 flex items-center justify-center text-[9px] font-mono text-red-800">
        CARSS SHIELD SECURITY AGENT WORKSPACE &bull; HIGH FAULT EXCEPTION REGISTRATION ACTIVE
      </footer>
    </div>
  );
}
