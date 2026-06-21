import React, { useState } from "react";
import { Plus, Trash2, ArrowRight, ArrowLeft, GitMerge, Layers } from "lucide-react";
import { Branch, Department } from "../types";

interface Step3Props {
  onNext: (data: { branches: Branch[]; departments: Department[] }) => void;
  onBack: () => void;
  initialBranches?: Branch[];
  initialDepartments?: Department[];
}

export function Step3Structure({ onNext, onBack, initialBranches, initialDepartments }: Step3Props) {
  const [branches, setBranches] = useState<Branch[]>(
    initialBranches && initialBranches.length > 0
      ? initialBranches
      : [
          { id: "BR-VI", name: "Victoria Island Branch (HQ)", city: "Lagos" },
          { id: "BR-LEKKI", name: "Lekki Phase 1 Branch", city: "Lagos" },
        ]
  );
  
  const [departments, setDepartments] = useState<Department[]>(
    initialDepartments && initialDepartments.length > 0
      ? initialDepartments
      : [
          { id: "DEPT-BAR", name: "Executive Mixology Bar" },
          { id: "DEPT-KITCHEN", name: "Traditional Hearth Kitchen" },
          { id: "DEPT-VIP", name: "VIP Lounge & Cohiba Room" },
        ]
  );

  const [newBranchName, setNewBranchName] = useState("");
  const [newBranchCity, setNewBranchCity] = useState("Lagos");
  const [newDeptName, setNewDeptName] = useState("");

  const addBranch = () => {
    if (!newBranchName.trim()) return;
    const key = "BR-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    setBranches([...branches, { id: key, name: newBranchName, city: newBranchCity }]);
    setNewBranchName("");
  };

  const deleteBranch = (id: string) => {
    setBranches(branches.filter((b) => b.id !== id));
  };

  const addDept = () => {
    if (!newDeptName.trim()) return;
    const key = "DEPT-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    setDepartments([...departments, { id: key, name: newDeptName }]);
    setNewDeptName("");
  };

  const deleteDept = (id: string) => {
    setDepartments(departments.filter((d) => d.id !== id));
  };

  const handleProceed = () => {
    onNext({ branches, departments });
  };

  return (
    <div className="space-y-6">
      <div className="border border-slate-800 bg-slate-900/40 p-5 rounded-xl space-y-2">
        <div className="flex items-center gap-2 text-[#c46210] font-mono text-xs">
          <GitMerge className="w-4 h-4 text-[#c46210]" />
          <span>AUTHORITY: LEVEL_80 (CEO)</span>
          <span className="text-slate-600">|</span>
          <span>TERRITORY: ORGANIZATION & BRACHES</span>
        </div>
        <h2 className="font-display font-bold text-2xl text-slate-100 uppercase tracking-tight">
          Step 3: Setup Territories, Branches & Departments
        </h2>
        <p className="text-sm text-slate-400">
          The CEO defines structural boundaries to segment operations. Roles, employees, shifts, orders, and sales strictly resolve within these specified territory containers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Branches */}
        <div className="border border-slate-800/80 bg-[#0f172a]/40 p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <Layers className="w-4 h-4 text-[#c46210]" />
            <span className="font-display font-bold text-base text-slate-200 uppercase tracking-wide">
              Active Branches & Zones
            </span>
          </div>

          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {branches.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between bg-slate-900/60 border border-slate-800 rounded-lg p-3"
              >
                <div>
                  <h4 className="font-mono text-xs text-slate-200 font-bold">{b.name}</h4>
                  <p className="text-[10px] text-slate-500 font-mono tracking-tight uppercase">
                    ID: {b.id} | Location: {b.city}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteBranch(b.id)}
                  className="p-1 px-2 text-slate-500 hover:text-red-400 rounded-md hover:bg-slate-800 transition"
                  title="Remove Branch"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
            <input
              type="text"
              placeholder="New Branch Name..."
              value={newBranchName}
              onChange={(e) => setNewBranchName(e.target.value)}
              className="bg-slate-900 border border-slate-850 rounded px-3 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#c46210]"
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="City/District..."
                value={newBranchCity}
                onChange={(e) => setNewBranchCity(e.target.value)}
                className="bg-slate-900 border border-slate-850 rounded px-3 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#c46210] w-full"
              />
              <button
                type="button"
                onClick={addBranch}
                className="bg-[#c46210] hover:bg-[#c46210]/95 text-white p-2 px-3 rounded flex items-center justify-center"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Departments */}
        <div className="border border-slate-800/80 bg-[#0f172a]/40 p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <Layers className="w-4 h-4 text-slate-400" />
            <span className="font-display font-bold text-base text-slate-200 uppercase tracking-wide">
              Operations Departments
            </span>
          </div>

          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {departments.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between bg-slate-900/60 border border-slate-800 rounded-lg p-3"
              >
                <div>
                  <h4 className="font-mono text-xs text-slate-200 font-bold">{d.name}</h4>
                  <p className="text-[10px] text-slate-500 font-mono">ID: {d.id}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteDept(d.id)}
                  className="p-1 px-2 text-slate-500 hover:text-red-400 rounded-md hover:bg-slate-800 transition"
                  title="Remove Department"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-2">
            <input
              type="text"
              placeholder="e.g. Traditional Kitchen, Cocktails Bar..."
              value={newDeptName}
              onChange={(e) => setNewDeptName(e.target.value)}
              className="bg-slate-900 border border-slate-850 rounded px-3 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#c46210] w-full"
            />
            <button
              type="button"
              onClick={addDept}
              className="bg-[#c46210] hover:bg-[#c46210]/95 text-white p-2 px-3 rounded flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#1e293b]/30 border border-slate-800/80 p-4 rounded-lg font-mono text-xs text-slate-400 space-y-1">
        <p className="text-slate-300 font-bold mb-1">CONSTITUTIONAL SECTOR BOUNDARIES:</p>
        <p>• Creates database rows in Certified Tables: <span className="text-[#c46210]">branches</span> and <span className="text-[#c46210]">departments</span></p>
        <p>• Ensures cross-branch visual triggers remain disallowed by default, guarding against unauthorized resource leaks.</p>
      </div>

      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 border border-slate-850 hover:bg-slate-800/20 text-slate-400 font-mono text-sm uppercase py-3 px-5 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleProceed}
          className="group flex items-center gap-2 bg-[#c46210] hover:bg-[#c46210]/95 text-white font-mono text-sm uppercase font-bold tracking-wider px-6 py-3 rounded-lg transition-transform duration-300 hover:translate-x-1"
        >
          <span>Proceed to Blueprint selection</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
