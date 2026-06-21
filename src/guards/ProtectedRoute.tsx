import React from "react";
import { CARSSRole } from "../types";
import { hasClearance } from "../navigation/NavigationConfig";
import { ShieldAlert, KeyRound, UserMinus } from "lucide-react";

interface ProtectedRouteProps {
  currentRole: CARSSRole | null;
  requiredRole: CARSSRole;
  children: React.ReactNode;
}

export function ProtectedRoute({ currentRole, requiredRole, children }: ProtectedRouteProps) {
  if (!currentRole) {
    return (
      <div className="p-8 border border-amber-500/20 bg-amber-500/5 text-slate-100 rounded-2xl max-w-xl mx-auto space-y-4 my-12 text-center">
        <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto text-amber-500">
          <UserMinus className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h2 className="text-sm font-mono font-bold tracking-wider text-amber-500 uppercase">
            [SESSION EXPIRED / CONSTITUTIONAL UNRESOLVED]
          </h2>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            Every screen inside CARSS must resolve a valid staff identity from certified profiles before active operations resume.
          </p>
        </div>
        <div className="text-[10px] font-mono text-slate-600 border-t border-slate-900 pt-3">
          TERRITORY: IDENTITY AUTHORITY LAYER // VOLUME 2
        </div>
      </div>
    );
  }

  const authorized = hasClearance(currentRole, requiredRole);

  if (!authorized) {
    return (
      <div className="p-8 border border-rose-500/30 bg-rose-500/5 text-slate-100 rounded-2xl max-w-xl mx-auto space-y-4 my-12 text-center">
        <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center mx-auto text-rose-500 animate-pulse">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-sm font-mono font-bold tracking-wider text-rose-400 uppercase">
            [ACCESS REFUSED: INSUFFICIENT PERMISSION LEVEL]
          </h2>
          <p className="text-xs text-slate-300 font-sans leading-relaxed">
            Your current effective role <span className="bg-rose-500/25 text-rose-200 px-1.5 py-0.5 rounded font-mono font-bold uppercase">{currentRole}</span> lacks clearance to operate within this terminal territory.
          </p>
          <p className="text-[11px] text-[#c46210] font-sans">
            Required Clearance: <span className="underline font-bold uppercase">{requiredRole}</span> (Level {requiredRole === "superadmin" ? 100 : requiredRole === "ceo" ? 80 : requiredRole === "manager" ? 50 : 10} or higher).
          </p>
        </div>
        <div className="p-3 bg-slate-950 rounded-lg border border-slate-900 text-left font-mono text-[9px] text-slate-400 space-y-1">
          <p className="text-slate-500 font-bold uppercase border-b border-slate-900 pb-1 mb-1">Constitutional Guard Report</p>
          <p>• RULE: Creator Authority &gt; Created Authority</p>
          <p>• BOUND: role_capabilities.allow_cross_branch = FALSE</p>
          <p>• ENFORCER: carss_validate_role_action()</p>
        </div>
        <div className="text-[10px] font-mono text-slate-500 border-t border-slate-900 pt-3">
          GOVERNANCE SEGMENT: VOLUME 1 & 3 // STATUS: ARRESTED
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
