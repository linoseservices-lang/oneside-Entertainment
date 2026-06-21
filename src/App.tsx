import React, { useState, useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { Step1Business } from "./components/Step1Business";
import { Step2CEO } from "./components/Step2CEO";
import { Step3Structure } from "./components/Step3Structure";
import { Step4Blueprint } from "./components/Step4Blueprint";
import { Step5Theme } from "./components/Step5Theme";
import { Step6Catalog } from "./components/Step6Catalog";
import { Step7GoLive } from "./components/Step7GoLive";
import { OnboardingState, AuditLog, CARSSRole } from "./types";
import { Terminal, Shield, Eye, Database, Activity, CheckCircle, ListTodo, Layers, Command, Play, Sparkles } from "lucide-react";

// Import Layout & Protection Guards
import { DashboardLayout } from "./layouts/DashboardLayout";
import { ProtectedRoute } from "./guards/ProtectedRoute";
import { AuthBoundary } from "./guards/AuthBoundary";

// Import Dynamic Page Skeletons
import DashboardPage from "./pages/Dashboard";
import OrdersPage from "./pages/Orders";
import InventoryPage from "./pages/Inventory";
import ProductsPage from "./pages/Products";
import MediaPage from "./pages/Media";
import CustomersPage from "./pages/Customers";
import StaffPage from "./pages/Staff";
import RolesPage from "./pages/Roles";
import ShiftsPage from "./pages/Shifts";
import TablesPage from "./pages/Tables";
import ReservationsPage from "./pages/Reservations";
import BookingsPage from "./pages/Bookings";
import PropertiesPage from "./pages/Properties";
import ReportsPage from "./pages/Reports";
import AnalyticsPage from "./pages/Analytics";
import SettingsPage from "./pages/Settings";
import OnboardingPage from "./pages/Onboarding";
import ProfilePage from "./pages/Profile";
import NotificationsPage from "./pages/Notifications";

// Page mapping dictionary matching central routing config
const PAGE_MAP: Record<string, React.ComponentType<any>> = {
  "/dashboard": DashboardPage,
  "/orders": OrdersPage,
  "/orders/list": OrdersPage,
  "/orders/detail": OrdersPage,
  "/inventory": InventoryPage,
  "/inventory/items": InventoryPage,
  "/inventory/movements": InventoryPage,
  "/products": ProductsPage,
  "/products/catalog": ProductsPage,
  "/products/categories": ProductsPage,
  "/media": MediaPage,
  "/media/bank": MediaPage,
  "/media/uploads": MediaPage,
  "/customers": CustomersPage,
  "/staff": StaffPage,
  "/roles": RolesPage,
  "/shifts": ShiftsPage,
  "/tables": TablesPage,
  "/reservations": ReservationsPage,
  "/bookings": BookingsPage,
  "/properties": PropertiesPage,
  "/reports": ReportsPage,
  "/analytics": AnalyticsPage,
  "/settings": SettingsPage,
  "/onboarding": OnboardingPage,
  "/profile": ProfilePage,
  "/notifications": NotificationsPage,
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [state, setState] = useState<OnboardingState | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);

  // Runtime Routing Switchers & Playgrounds
  const [workspaceView, setWorkspaceView] = useState<"onboarding" | "enterprise">("onboarding");
  const [currentPath, setCurrentPath] = useState("/dashboard");
  const [currentRole, setCurrentRole] = useState<CARSSRole>("superadmin");

  // Fetch the current server state on load
  const fetchState = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/carss/state");
      if (!res.ok) throw new Error("Could not retrieve state status from backend Express container.");
      const data = await res.json();
      setState(data.state);
      setLogs(data.logs || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to sync with CARSS workspace instance.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchState();
  }, []);

  // Auto switch views when activation updates on server
  useEffect(() => {
    if (state?.is_activated) {
      setWorkspaceView("enterprise");
    }
  }, [state?.is_activated]);

  // Post update for standard steps
  const handleNextStep = async (nextStep: number, dataPayload?: any) => {
    try {
      setLoading(true);
      const res = await fetch("/api/carss/step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step: nextStep,
          data: dataPayload,
        }),
      });
      if (!res.ok) throw new Error("Step state advancement rejected by CARSS Enterprise rules.");
      const updated = await res.json();
      setState(updated.state);
      setLogs(updated.logs || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Could not push step updates to backend.");
    } finally {
      setLoading(false);
    }
  };

  // Back trigger sets state on server too
  const handleBackStep = async () => {
    if (!state) return;
    const prev = Math.max(1, state.current_step - 1);
    await handleNextStep(prev);
  };

  // Reset entire workflow mapping
  const handleReset = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/carss/reset", { method: "POST" });
      if (!res.ok) throw new Error("Reset action rejected by authority controls.");
      const cleared = await res.json();
      setState(cleared.state);
      setLogs(cleared.logs || []);
      setError("");
      // When resetting, we jump back to onboarding wizard
      setWorkspaceView("onboarding");
      setCurrentPath("/dashboard");
      setCurrentRole("superadmin");
    } catch (err: any) {
      console.error("Reset issue:", err);
      setError("Reset command failed.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !state) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center space-y-4 font-mono select-none">
        <div className="w-12 h-12 rounded-full border-4 border-t-[#c46210] border-slate-800 animate-spin" />
        <p className="text-xs uppercase tracking-widest text-[#c46210] font-extrabold">CARSS Authority Booting...</p>
      </div>
    );
  }

  const currentStep = state?.current_step || 1;

  // Track interactive progress checklist labels
  const stepsList = [
    { num: 1, label: "ROOT BUSINESS" },
    { num: 2, label: "CEO IDENTITY" },
    { num: 3, label: "ORGANIZATION" },
    { num: 4, label: "BLUEPRINT" },
    { num: 5, label: "BRAND THEME" },
    { num: 6, label: "CATALOG SEED" },
    { num: 7, label: "GO LIVE" },
  ];

  // Resolve current active workspace component
  const CurrentPageComponent = PAGE_MAP[currentPath] || DashboardPage;

  // Find required role for current route
  const getRequiredRoleForPath = (path: string): CARSSRole => {
    const routeKeys = [
      "/dashboard",
      "/orders/list",
      "/orders/detail",
      "/orders",
      "/inventory/items",
      "/inventory/movements",
      "/inventory",
      "/products/catalog",
      "/products/categories",
      "/products",
      "/media/bank",
      "/media/uploads",
      "/media",
      "/customers",
      "/staff",
      "/roles",
      "/shifts",
      "/tables",
      "/reservations",
      "/bookings",
      "/properties",
      "/reports",
      "/analytics",
      "/settings",
      "/onboarding",
      "/profile",
      "/notifications",
    ];
    
    // Exact mapping or general prefixes
    if (path.startsWith("/orders")) return "staff";
    if (path === "/inventory/movements") return "manager";
    if (path.startsWith("/inventory")) return "staff";
    if (path === "/products/catalog") return "manager";
    if (path.startsWith("/products")) return "staff";
    if (path === "/media/uploads") return "manager";
    if (path.startsWith("/media")) return "staff";
    if (path.startsWith("/staff")) return "manager";
    if (path.startsWith("/roles")) return "ceo";
    if (path.startsWith("/properties")) return "manager";
    if (path.startsWith("/reports")) return "ceo";
    if (path.startsWith("/analytics")) return "ceo";
    if (path.startsWith("/settings")) return "ceo";
    if (path.startsWith("/onboarding")) return "superadmin";
    
    return "staff"; // Fallback lowest
  };

  const activePathRequirement = getRequiredRoleForPath(currentPath);

  return (
    <AuthBoundary>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-[#c46210]/30 selection:text-white">
        
        {/* PREMIUM CONTEXT SPLITTER BAR */}
        <div className="sticky top-0 z-50 w-full bg-slate-950 border-b border-slate-900 select-none">
          <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0c101b] rounded-b-xl border-x border-b border-slate-900/40">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-extrabold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#c46210]" /> Context:
              </span>
              <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded ${
                state?.is_activated
                  ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                  : "bg-amber-500/10 border border-amber-500/20 text-amber-400"
              }`}>
                {state?.is_activated ? "Activated Reality (A+)" : "Sandbox Seeder Pending"}
              </span>
            </div>

            {/* Main Interactive View Switch Nodes */}
            <div className="flex items-center gap-2 bg-slate-950 rounded-lg p-1 border border-slate-900">
              <button
                onClick={() => setWorkspaceView("onboarding")}
                className={`px-3 py-1 rounded text-[10px] font-mono tracking-tight font-extrabold uppercase transition-all duration-300 ${
                  workspaceView === "onboarding"
                    ? "bg-[#c46210] text-slate-100 font-extrabold shadow"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                1. Onboarding Wizard Stage
              </button>
              
              <button
                onClick={() => setWorkspaceView("enterprise")}
                className={`px-3 py-1 rounded text-[10px] font-mono tracking-tight font-extrabold uppercase transition-all duration-300 flex items-center gap-1.5 ${
                  workspaceView === "enterprise"
                    ? "bg-[#c46210] text-slate-100 font-extrabold shadow"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                2. Enterprise Layout Shell <span className="bg-slate-900 text-stone-400 text-[8px] px-1 py-0.2 rounded font-mono">DASHBOARD</span>
              </button>
            </div>
          </div>
        </div>

        {/* WORKSPACE RENDERING SWITCH */}
        {workspaceView === "onboarding" ? (
          <div className="flex-1 flex flex-col">
            {/* Standard Glass Header Navigation */}
            <Navigation
              onReset={handleReset}
              isActivated={state?.is_activated || false}
              businessName={state?.business?.name}
            />

            {/* Main Container Setup: Responsive Onboarding Stage Slider & Side log bar */}
            <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Onboarding Form Area */}
              <div className="lg:col-span-8 space-y-6">
                {error && (
                  <div className="p-4 border border-rose-500/40 bg-rose-500/10 text-rose-200 text-xs font-mono rounded-xl flex items-center justify-between">
                    <span>[AUTHORITY EXCEPTION]: {error}</span>
                    <button onClick={() => setError("")} className="text-[10px] underline hover:text-white uppercase font-bold">Dismiss</button>
                  </div>
                )}

                {/* Checklist line timeline */}
                <div className="bg-slate-900/30 border border-slate-900 rounded-xl p-4 hidden md:block select-none">
                  <div className="flex items-center justify-between">
                    {stepsList.map((st, idx) => {
                      const isActive = st.num === currentStep;
                      const isPassed = st.num < currentStep;
                      return (
                        <React.Fragment key={st.num}>
                          <button
                            type="button"
                            onClick={() => {
                              if (isPassed || st.num <= currentStep) {
                                handleNextStep(st.num);
                              }
                            }}
                            className="flex flex-col items-center gap-1.5 focus:outline-none group"
                          >
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-all duration-350 ${
                              isActive
                                ? "bg-[#c46210] border-[#c46210] text-slate-100 ring-2 ring-[#c46210]/40 shadow-lg shadow-[#c46210]/20"
                                : isPassed
                                ? "bg-emerald-500/10 border-emerald-500 text-emerald-400 text-[10px]"
                                : "bg-slate-950 border-slate-900 text-slate-500 group-hover:border-slate-800"
                            }`}>
                              {st.num}
                            </div>
                            <span className={`text-[9px] font-mono tracking-wider font-extrabold uppercase ${
                              isActive ? "text-[#c46210]" : isPassed ? "text-emerald-400" : "text-slate-600"
                            }`}>
                              {st.label}
                            </span>
                          </button>
                          {idx < stepsList.length - 1 && (
                            <div className={`h-[1px] flex-1 mx-2 transition-colors duration-300 ${
                              isPassed ? "bg-emerald-500/50" : "bg-slate-900"
                            }`} />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* Form Panels Card box */}
                <div className="bg-slate-900/10 border border-slate-900 p-6 md:p-8 rounded-2xl ring-1 ring-slate-900/50 min-h-[460px]">
                  {currentStep === 1 && (
                    <Step1Business
                      initialData={state?.business}
                      onNext={(data) => handleNextStep(2, data)}
                    />
                  )}

                  {currentStep === 2 && (
                    <Step2CEO
                      initialData={state?.ceo}
                      onBack={handleBackStep}
                      onNext={(data) => handleNextStep(3, data)}
                    />
                  )}

                  {currentStep === 3 && (
                    <Step3Structure
                      initialBranches={state?.branches}
                      initialDepartments={state?.departments}
                      onBack={handleBackStep}
                      onNext={(data) => handleNextStep(4, data)}
                    />
                  )}

                  {currentStep === 4 && (
                    <Step4Blueprint
                      initialBlueprint={state?.blueprint}
                      onBack={handleBackStep}
                      onNext={(data) => handleNextStep(5, data)}
                    />
                  )}

                  {currentStep === 5 && (
                    <Step5Theme
                      initialTheme={state?.theme}
                      blueprint={state?.blueprint}
                      onBack={handleBackStep}
                      onNext={(data) => handleNextStep(6, data)}
                    />
                  )}

                  {currentStep === 6 && (
                    <Step6Catalog
                      initialCatalogItems={state?.catalog_items}
                      onBack={handleBackStep}
                      onNext={(data) => handleNextStep(7, data)}
                    />
                  )}

                  {currentStep === 7 && (
                    <div className="space-y-6">
                      <Step7GoLive
                        business={state?.business || null}
                        ceo={state?.ceo || null}
                        branches={state?.branches || []}
                        departments={state?.departments || []}
                        blueprint={state?.blueprint || null}
                        theme={state?.theme || null}
                        catalogItems={state?.catalog_items || []}
                        auditLogs={logs}
                      />
                      
                      {/* Interactive Button to switch directly into Active Enterprise Shell */}
                      <div className="flex justify-end pt-4 border-t border-slate-900">
                        <button
                          type="button"
                          onClick={() => setWorkspaceView("enterprise")}
                          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#c46210] hover:bg-[#a6510c] text-slate-100 text-xs font-mono font-bold uppercase select-none transition-all shadow-lg shadow-[#c46210]/10"
                        >
                          <span>Explore Dynamic Enterprise Shell</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Check State Banner */}
                <div className="md:hidden flex items-center justify-between p-3.5 bg-slate-900/60 border border-slate-900 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">CURRENT COMPLIANCE LEVEL</span>
                  <span className="text-[10px] font-mono text-[#c46210] font-extrabold">STEP {currentStep} OF 7</span>
                </div>
              </div>

              {/* Server Log ledger rail */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="border border-slate-900 bg-slate-950 rounded-2xl overflow-hidden shadow-xl shadow-black/40">
                  <div className="bg-slate-900/30 border-b border-slate-900 p-4 flex items-center justify-between select-none">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                      <span className="text-[11px] font-mono font-extrabold text-slate-300 uppercase tracking-widest">
                        Enterprise Log Spine
                      </span>
                    </div>
                    <div className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded border border-slate-900">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                      <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">LIVE</span>
                    </div>
                  </div>

                  {/* List logs */}
                  <div className="p-4 space-y-3.5 max-h-[500px] overflow-y-auto custom-scrollbar">
                    {logs.length === 0 ? (
                      <div className="text-center py-8 text-slate-600 font-mono text-[10px]">
                        No events logged. Awaiting SuperAdmin interactions.
                      </div>
                    ) : (
                      [...logs].reverse().map((log) => (
                        <div
                          key={log.id}
                          className="text-[10px] font-mono space-y-1 bg-slate-900/20 hover:bg-slate-900/40 p-3 rounded-xl border border-slate-900/60 transition-colors"
                        >
                          <div className="flex items-center justify-between text-slate-500">
                            <span className="text-[#c46210] font-bold uppercase tracking-tight">[{log.event_type}]</span>
                            <span className="text-[8px] text-slate-600">{new Date(log.created_at).toLocaleTimeString()}</span>
                          </div>
                          <p className="text-slate-300 leading-normal font-normal">
                            {log.payload}
                          </p>
                          <div className="flex items-center justify-between text-[8px] border-t border-slate-900/80 pt-1 mt-1 text-slate-500">
                            <span>ACTOR: {log.actor}</span>
                            <span className="uppercase text-[7px] bg-slate-900 px-1 py-0.2 rounded text-slate-400">
                              {log.resource_type}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="bg-slate-900/20 border-t border-slate-900 p-3.5 flex items-center justify-between text-[9px] font-mono text-slate-500 select-none">
                    <span className="uppercase font-semibold">State Traceable</span>
                    <span className="text-emerald-400 font-bold">TOTAL ACTIONS: {logs.length}</span>
                  </div>
                </div>

                {/* Session configuration properties */}
                <div className="border border-slate-900 bg-slate-950 rounded-2xl p-4 space-y-3 select-none">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">
                    Active Session Metadata
                  </span>
                  
                  <div className="space-y-2 text-[10px] font-mono">
                    <div className="flex justify-between items-center text-slate-400">
                      <span>Business Category:</span>
                      <span className="text-slate-100 font-bold">{state?.business?.category || "Awaiting Instantiation"}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>Active Branch Count:</span>
                      <span className="text-slate-100 font-bold">{state?.branches?.length || 0}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>Active Dept Count:</span>
                      <span className="text-slate-100 font-bold">{state?.departments?.length || 0}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-400">
                      <span>Product Baseline:</span>
                      <span className="text-slate-100 font-bold">{state?.catalog_items?.length || 0} Products</span>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        ) : (
          /* ENTERPRISE REALITY WORKSPACE (DYNAMIC ROUTING ENVIRONMENT) */
          <DashboardLayout
            currentRole={currentRole}
            onChangeRole={setCurrentRole}
            currentPath={currentPath}
            onNavigate={setCurrentPath}
            businessName={state?.business?.name || "UNREGISTERED OFFICE"}
            blueprintType={state?.blueprint || "GENERAL_BLUEPRINT"}
          >
            {/* Protected Route framework wrapper utilizing core clearance verification */}
            <ProtectedRoute currentRole={currentRole} requiredRole={activePathRequirement}>
              <CurrentPageComponent />
            </ProtectedRoute>
          </DashboardLayout>
        )}
      </div>
    </AuthBoundary>
  );
}

// Simple local arrow icons
function ArrowRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={props.className} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}
