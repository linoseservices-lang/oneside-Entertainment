import React from "react";
import { Command, CheckCircle, HelpCircle } from "lucide-react";

interface OnboardingLayoutProps {
  currentStep: number;
  totalSteps: number;
  children: React.ReactNode;
}

export function OnboardingLayout({ currentStep, totalSteps, children }: OnboardingLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-[#c46210]/30 font-sans">
      <header className="h-16 border-b border-slate-900 bg-slate-950/40 backdrop-blur-md px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Command className="w-5 h-5 text-[#c46215]" />
          <span className="text-xs font-mono font-extrabold tracking-widest text-[#c46210] uppercase">
            CARSS Deployer
          </span>
        </div>

        <div className="flex items-center gap-2 select-none">
          <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">
            WIZARD PROGRESS:
          </span>
          <span className="px-2 py-0.5 rounded border border-slate-800 bg-slate-900 text-[10px] font-mono font-bold text-slate-300">
            STEP {currentStep} OF {totalSteps}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-6 md:p-8 flex flex-col justify-center">
        {children}
      </main>

      <footer className="h-10 border-t border-slate-900 bg-slate-950/20 px-6 flex items-center justify-between text-[9px] font-mono text-slate-600">
        <span>ONBOARDING FLOW v1.0 [FROZEN]</span>
        <span className="flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5" /> Support Context Active
        </span>
      </footer>
    </div>
  );
}
