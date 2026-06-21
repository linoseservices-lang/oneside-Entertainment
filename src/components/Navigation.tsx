import React from "react";
import { Terminal, Shield, RefreshCw, Cpu } from "lucide-react";

interface NavigationProps {
  onReset: () => void;
  isActivated: boolean;
  businessName?: string;
}

export function Navigation({ onReset, isActivated, businessName }: NavigationProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#0f172a]/65 backdrop-blur-xl border-b border-slate-800/60 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[#c46210]/20 rounded-lg border border-[#c46210]/50 animate-pulse">
          <Cpu className="w-5 h-5 text-[#c46210]" />
        </div>
        <div>
          <span className="font-display font-extrabold text-sm tracking-widest text-slate-100">
            CARSS OPERATING SYSTEM
          </span>
          <p className="text-[10px] text-slate-400 font-mono tracking-tight uppercase">
            {businessName ? `Entity: ${businessName}` : "Onboarding & Organization Territory"}
          </p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <div className="flex items-center gap-2 bg-[#1e293b]/50 border border-slate-800 rounded-full px-4 py-1.5 text-xs">
          <Shield className="w-3.5 h-3.5 text-[#25d366]" />
          <span className="text-slate-300 font-mono">ROLE: SYSTEM_SUPERADMIN (Level 100)</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#25d366] animate-pulse"></span>
          <span className="text-[11px] font-mono tracking-wider text-[#25d366]">
            VICTORIA ISLAND DISTRICT ACTIVE
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-slate-700 hover:border-red-500/50 hover:bg-red-500/10 text-xs font-mono text-slate-400 hover:text-red-400 transition-all duration-300"
          title="Baseline and clear simulated database state for testing"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>System Reset</span>
        </button>
      </div>
    </header>
  );
}
