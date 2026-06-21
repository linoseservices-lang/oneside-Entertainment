import React, { useState, useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { Step1Business } from "./components/Step1Business";
import { Step2CEO } from "./components/Step2CEO";
import { Step3Structure } from "./components/Step3Structure";
import { Step4Blueprint } from "./components/Step4Blueprint";
import { Step5Theme } from "./components/Step5Theme";
import { Step6Catalog } from "./components/Step6Catalog";
import { Step7GoLive } from "./components/Step7GoLive";
import { OnboardingState, AuditLog } from "./types";
import { Terminal, Shield, Eye, Database, Activity, CheckCircle, ListTodo } from "lucide-react";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [state, setState] = useState<OnboardingState | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);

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
    } catch (err: any) {
      console.error("Reset issue:", err);
      setError("Reset command failed.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !state) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center space-y-4 font-mono">
        <div className="w-12 h-12 rounded-full border-4 border-t-[#c46210] border-slate-800 animate-spin" />
        <p className="text-xs uppercase tracking-widest text-[#c46210]">CARSS Authority Booting...</p>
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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-[#c46210]/30 selection:text-white">
      {/* Absolute Stickied Glass Header Navigation */}
      <Navigation
        onReset={handleReset}
        isActivated={state?.is_activated || false}
        businessName={state?.business?.name}
      />

      {/* Main Container Setup: Responsive Layout Grid with Core Panel and Live Event logs Side Rail */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Central interactive wizard panel (8 cols on lg) */}
        <main className="lg:col-span-8 space-y-6">
          {error && (
            <div className="p-4 border border-rose-500/40 bg-rose-500/10 text-rose-200 text-xs font-mono rounded-xl flex items-center justify-between">
              <span>[AUTHORITY EXCEPTION]: {error}</span>
              <button onClick={() => setError("")} className="text-[10px] underline hover:text-white uppercase">Dismiss</button>
            </div>
          )}

          {/* Stepper Progress bar pipeline widget */}
          <div className="bg-slate-900/30 border border-slate-900 rounded-xl p-4 hidden md:block">
            <div className="flex items-center justify-between">
              {stepsList.map((st, idx) => {
                const isActive = st.num === currentStep;
                const isPassed = st.num < currentStep;
                return (
                  <React.Fragment key={st.num}>
                    <button
                      type="button"
                      onClick={() => {
                        // Allow navigating directly to already cleared steps for luxury iteration
                        if (isPassed || st.num <= currentStep) {
                          handleNextStep(st.num);
                        }
                      }}
                      className="flex flex-col items-center gap-1.5 focus:outline-none group"
                    >
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-all duration-300 ${
                        isActive
                          ? "bg-[#c46210] border-[#c46210] text-slate-100 ring-2 ring-[#c46210]/40 shadow-lg shadow-[#c46210]/20"
                          : isPassed
                          ? "bg-[#25d366]/10 border-[#25d366] text-[#25d366]"
                          : "bg-slate-950 border-slate-800 text-slate-500 group-hover:border-slate-700"
                      }`}>
                        {st.num}
                      </div>
                      <span className={`text-[9px] font-mono tracking-wider font-extrabold uppercase ${
                        isActive ? "text-[#c46210]" : isPassed ? "text-[#25d366]" : "text-slate-600"
                      }`}>
                        {st.label}
                      </span>
                    </button>
                    {idx < stepsList.length - 1 && (
                      <div className={`h-[1px] flex-1 mx-2 transition-colors duration-300 ${
                        isPassed ? "bg-[#25d366]" : "bg-slate-850"
                      }`} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Current Step Component Switch Matrix */}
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
            )}
          </div>

          {/* Mobile Check State Banner */}
          <div className="md:hidden flex items-center justify-between p-3.5 bg-slate-900/60 border border-slate-900 rounded-xl">
            <span className="text-xs font-mono text-slate-400">CURRENT COMPLIANCE LEVEL</span>
            <span className="text-xs font-mono text-[#c46210] font-bold">STEP {currentStep} OF 7</span>
          </div>
        </main>

        {/* Live Event audit ledger log side rail (4 cols on lg) */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="border border-slate-900 bg-slate-950 rounded-2xl overflow-hidden shadow-xl shadow-black/40">
            {/* Header segment of log rail */}
            <div className="bg-slate-900/30 border-b border-slate-900 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#25d366] animate-pulse" />
                <span className="text-[11px] font-mono font-extrabold text-slate-300 uppercase tracking-widest">
                  Enterprise Log Spine
                </span>
              </div>
              <div className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded border border-slate-900">
                <span className="w-1.5 h-1.5 bg-[#25d366] rounded-full animate-ping" />
                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">LIVE</span>
              </div>
            </div>

            {/* List log container (Chronological order) */}
            <div className="p-4 space-y-3.5 max-h-[580px] overflow-y-auto custom-scrollbar">
              {logs.length === 0 ? (
                <div className="text-center py-8 text-slate-600 font-mono text-[10px]">
                  No events logged. Awaiting SuperAdmin interactions.
                </div>
              ) : (
                // Display in reverse chronological order (newest on top)
                [...logs].reverse().map((log) => {
                  const isSystem = log.actor === "SuperAdmin";
                  return (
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
                  );
                })
              )}
            </div>

            {/* Log footer mapping */}
            <div className="bg-slate-900/20 border-t border-slate-900 p-3.5 flex items-center justify-between text-[9px] font-mono text-slate-500">
              <span className="uppercase">State Traceable</span>
              <span className="text-[#25d366] font-bold">TOTAL ACTIONS: {logs.length}</span>
            </div>
          </div>

          {/* Quick authority stats overview panel */}
          <div className="border border-slate-900 bg-slate-950 rounded-2xl p-4 space-y-3">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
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
  );
}
