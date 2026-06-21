import React, { useState } from "react";
import { CARSSRole, SidebarItem } from "../types";
import { NAVIGATION_CONFIG, hasClearance } from "../navigation/NavigationConfig";
import {
  ShoppingCart,
  Boxes,
  Tag,
  Image,
  Users,
  ShieldCheck,
  UserCheck,
  Grid,
  Calendar,
  Hotel,
  Map,
  RefreshCw,
  FileSpreadsheet,
  BarChart3,
  Settings,
  UserCircle,
  Bell,
  ChevronRight,
  LogOut,
  Sparkles,
  Command,
  MonitorCheck,
  Building
} from "lucide-react";

// Lucide icon mapping
const IconMap: Record<string, React.ComponentType<any>> = {
  ShoppingCart,
  Boxes,
  Tag,
  Image,
  Users,
  ShieldCheck,
  UserCheck,
  Grid,
  Calendar,
  Hotel,
  Map,
  RefreshCw,
  FileSpreadsheet,
  BarChart3,
  Settings,
  UserCircle,
  Bell,
};

interface DashboardLayoutProps {
  currentRole: CARSSRole;
  onChangeRole: (role: CARSSRole) => void;
  currentPath: string;
  onNavigate: (path: string) => void;
  businessName: string;
  blueprintType: string;
  children: React.ReactNode;
}

export function DashboardLayout({
  currentRole,
  onChangeRole,
  currentPath,
  onNavigate,
  businessName,
  blueprintType,
  children,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Filter groups and items based on role permission configuration
  const filteredNavigation = NAVIGATION_CONFIG.map((group) => {
    const visibleItems = group.items.filter((item) =>
      hasClearance(currentRole, item.requiredRole)
    );
    return {
      ...group,
      items: visibleItems,
    };
  }).filter((group) => group.items.length > 0);

  // Generate simple breadcrumbs list based on path
  const breadcrumbs = currentPath.split("/").filter(Boolean);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      
      {/* 1. SIDEBAR REGISTRY LAYOUT */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } hidden md:flex flex-col border-r border-slate-900 bg-slate-950/70 backdrop-blur-md transition-all duration-300 shrink-0`}
      >
        {/* Branding Head */}
        <div className="h-16 px-4 border-b border-slate-900 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#c46210] flex items-center justify-center text-slate-100">
            <Command className="w-4 h-4" />
          </div>
          {sidebarOpen && (
            <div className="flex flex-col select-none">
              <span className="text-[11px] font-mono tracking-widest font-extrabold text-[#c46210]">CARSS</span>
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">ENTERPRISE SHELL</span>
            </div>
          )}
        </div>

        {/* Dynamic Navigation Groups list */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6 custom-scrollbar">
          {filteredNavigation.map((group) => (
            <div key={group.id} className="space-y-1">
              {sidebarOpen && (
                <span className="px-3 text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                  {group.groupTitle}
                </span>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const IconComponent = IconMap[item.icon] || Settings;
                  const isActive = currentPath === item.path;

                  return (
                    <button
                      key={item.path}
                      onClick={() => onNavigate(item.path)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-xs transition-all duration-300 ${
                        isActive
                          ? "bg-[#c46210]/15 text-[#c46210] font-bold border border-[#c46210]/20"
                          : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/40 border border-transparent"
                      }`}
                      title={item.label}
                    >
                      <IconComponent className={`w-4 h-4 ${isActive ? "text-[#c46210]" : "text-slate-400"}`} />
                      {sidebarOpen && (
                        <span className="truncate leading-none uppercase font-semibold text-[10px] tracking-wide">
                          {item.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer info showing workspace status */}
        <div className="p-4 border-t border-slate-900 bg-slate-950/40 space-y-2">
          {sidebarOpen && (
            <div className="space-y-1.5 ">
              <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500">
                <Building className="w-3.5 h-3.5 text-slate-600" />
                <span className="truncate max-w-[140px] uppercase font-bold">{businessName || "UNNAMED"}</span>
              </div>
              <div className="px-2 py-0.5 rounded bg-[#c46210]/10 border border-[#c46210]/30 text-[8px] text-[#c46210] font-mono uppercase font-extrabold tracking-widest inline-block select-all">
                {blueprintType || "GENERAL_OS"}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* 2. DYNAMIC CONTENT WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Header System with breadcrumbs & active clearance role switcher */}
        <header className="h-16 border-b border-slate-900 bg-slate-950/40 backdrop-blur-md px-6 flex items-center justify-between z-10">
          
          {/* Left panel of header: Breadcrumbs */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-lg border border-slate-900 bg-slate-900/20 hover:bg-slate-900/40 text-slate-400 hover:text-white transition-colors block md:hidden"
            >
              <Command className="w-4 h-4 text-[#c46210]" />
            </button>

            <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-mono tracking-tight text-slate-500 uppercase">
              <span>CARSS</span>
              <ChevronRight className="w-3 h-3 text-slate-700" />
              <span>ENTERPRISE</span>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb}>
                  <ChevronRight className="w-3 h-3 text-slate-700" />
                  <span className={idx === breadcrumbs.length - 1 ? "text-slate-300 font-bold" : ""}>
                    {crumb}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right panel of header: Role Switcher & Diagnostics */}
          <div className="flex items-center gap-4">
            
            {/* Dynamic Active Role Switcher */}
            <div className="flex items-center gap-2 bg-slate-900/20 border border-slate-900 rounded-xl px-2.5 py-1.5">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest hidden lg:block font-bold">
                Clearance:
              </span>
              <select
                value={currentRole}
                onChange={(e) => onChangeRole(e.target.value as CARSSRole)}
                className="bg-transparent text-[10px] font-mono font-bold uppercase text-[#c46210] focus:outline-none cursor-pointer"
                title="Surgical Role Delegation Overrides"
              >
                <option value="superadmin" className="bg-slate-950 text-slate-200">SuperAdmin (Level 100)</option>
                <option value="ceo" className="bg-slate-950 text-slate-200">CEO (Level 80)</option>
                <option value="manager" className="bg-slate-950 text-slate-200">Manager (Level 50)</option>
                <option value="staff" className="bg-slate-950 text-slate-200">Staff (Level 10)</option>
              </select>
            </div>

            {/* Simulated Ping State */}
            <div className="flex items-center gap-1.5 px-2 py-1 border border-slate-900 bg-slate-900/10 rounded-lg text-[9px] font-mono text-slate-500 select-none">
              <MonitorCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">TAMPER-PROOF LEDGER STREAMING</span>
            </div>
          </div>
        </header>

        {/* Content workspace window */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          {children}
        </main>

        {/* Placeholder Footer */}
        <footer className="h-10 border-t border-slate-900 bg-slate-950/20 px-6 flex items-center justify-between text-[9px] font-mono text-slate-600 select-none">
          <span>VOLUME 16 // ANTIGRAVITY COMPLIANCE REPORT</span>
          <span>GRADE A+ CERTIFIED ACTIVE LEDGER</span>
        </footer>

      </div>
    </div>
  );
}
