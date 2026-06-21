import React from "react";
import { Terminal, Shield, Database, Cpu, Milestone, Layers, Network } from "lucide-react";
import { CARSSRole } from "../types";

interface PageSkeletonProps {
  pageName: string;
  territory: string;
  requiredRole: CARSSRole;
  constitutionalDependency: string;
  futureDataDependency: string;
  description: string;
  blueprint?: string;
}

export function PageSkeletonTemplate({
  pageName,
  territory,
  requiredRole,
  constitutionalDependency,
  futureDataDependency,
  description,
  blueprint = "Hospitality Operating System",
}: PageSkeletonProps) {
  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      {/* Visual Header Panel */}
      <div className="border border-slate-900 bg-slate-950 p-6 rounded-2xl relative overflow-hidden space-y-3 shadow-lg shadow-black/20">
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
          <Network className="w-40 h-40 text-slate-500" />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
          <span>TERRITORY: {territory}</span>
          <span>|</span>
          <span className="text-[#c46210]">{blueprint}</span>
        </div>

        <h1 className="font-display font-extrabold text-3xl text-slate-50 tracking-tight uppercase">
          {pageName}
        </h1>
        
        <p className="text-sm text-slate-400 max-w-3xl leading-relaxed">
          {description}
        </p>
      </div>

      {/* Dependency Specification Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Required Role */}
        <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-xl space-y-1.5 hover:border-slate-800 transition-colors">
          <div className="flex items-center gap-2 text-slate-400">
            <Shield className="w-4 h-4 text-[#c46210]" />
            <span className="text-[10px] font-mono uppercase tracking-wider">Required Role Coverage</span>
          </div>
          <div className="text-sm font-mono font-bold uppercase text-slate-200">
            {requiredRole}
          </div>
          <p className="text-[9px] text-slate-500">
            Enforced at runtime by RouteVisibilityMap checks.
          </p>
        </div>

        {/* Territory */}
        <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-xl space-y-1.5 hover:border-slate-800 transition-colors">
          <div className="flex items-center gap-2 text-slate-400">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] font-mono uppercase tracking-wider">Constitutional Index</span>
          </div>
          <div className="text-xs font-mono font-bold text-slate-200 line-clamp-1">
            {territory}
          </div>
          <p className="text-[9px] text-slate-500">
            Operational boundary context.
          </p>
        </div>

        {/* Constitutional Volume */}
        <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-xl space-y-1.5 hover:border-slate-800 transition-colors">
          <div className="flex items-center gap-2 text-slate-400">
            <Milestone className="w-4 h-4 text-blue-400" />
            <span className="text-[10px] font-mono uppercase tracking-wider">Governance Volume</span>
          </div>
          <div className="text-xs font-mono font-bold text-[#c46210] line-clamp-1">
            {constitutionalDependency}
          </div>
          <p className="text-[9px] text-slate-500">
            Certified volume anchor points.
          </p>
        </div>

        {/* Future Data Dependency */}
        <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-xl space-y-1.5 hover:border-slate-800 transition-colors">
          <div className="flex items-center gap-2 text-slate-400">
            <Database className="w-4 h-4 text-purple-400" />
            <span className="text-[10px] font-mono uppercase tracking-wider">Database References</span>
          </div>
          <div className="text-xs font-mono font-bold text-slate-300 line-clamp-1" title={futureDataDependency}>
            {futureDataDependency}
          </div>
          <p className="text-[9px] text-slate-500">
            Required certified backend entities.
          </p>
        </div>
      </div>

      {/* Conceptual UI Interactive Board / Future Territory Attachment Points */}
      <div className="border border-slate-900 bg-slate-950 rounded-2xl p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-900 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4.5 h-4.5 text-[#25d366]" />
            <span className="text-xs font-mono font-extrabold text-slate-300 uppercase tracking-widest">
              Live Architectural Playground Boundary
            </span>
          </div>
          <div className="px-2 py-0.5 rounded border border-[#c46210]/30 bg-[#c46210]/10 text-[9px] text-[#c46210] font-mono uppercase font-bold tracking-tight">
            Level-5 Shield Engaged
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
              Certified Concept Wireframe
            </span>
            
            <div className="border border-dashed border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-3 min-h-[220px]">
              <div className="w-8 h-8 rounded-full border border-[#c46210]/40 flex items-center justify-center text-[#c46210] bg-[#c46210]/5 animate-pulse">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono font-extrabold text-[#c46210] uppercase tracking-wide">
                  SKELETON CONTAINER BOUND
                </span>
                <p className="text-[11px] text-slate-400 max-w-sm">
                  This framework handles routing configuration and responsive layouts. Future micro-modules hook directly into the mapped databases.
                </p>
              </div>
              <div className="bg-slate-900/60 font-mono text-[9px] text-slate-500 px-3 py-1 rounded border border-slate-900">
                ACTIVE_PORT: 3000 // NODE_ENV: PRODUCTION
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-xl space-y-4 font-mono text-[10px]">
            <span className="text-[10px] font-bold text-slate-400 block border-b border-slate-900 pb-2 uppercase tracking-wide">
              Attachment Diagnostics
            </span>

            <div className="space-y-3 text-slate-350">
              <div className="space-y-1">
                <span className="text-slate-500 block">SCHEMA ANCHOR:</span>
                <span className="text-emerald-400 break-all">{futureDataDependency.split(",")[0] || "None"}</span>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 block">ENFORCED EXPLICITLY IN:</span>
                <span className="text-slate-300 break-all">{constitutionalDependency}</span>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 block">DYNAMIC CONTROLS:</span>
                <span className="text-purple-400">role_capabilities &gt; {requiredRole}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
