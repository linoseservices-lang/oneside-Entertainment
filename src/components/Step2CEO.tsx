import React, { useState } from "react";
import { User, Mail, ShieldAlert, Key, Phone, ArrowRight, ArrowLeft } from "lucide-react";

interface Step2Props {
  onNext: (data: { ceo: { full_name: string; phone: string; email: string; pin_code: string } }) => void;
  onBack: () => void;
  initialData?: any;
}

export function Step2CEO({ onNext, onBack, initialData }: Step2Props) {
  const [fullName, setFullName] = useState(initialData?.full_name || "Mazi mfventures");
  const [email, setEmail] = useState(initialData?.email || "mfventures01@gmail.com");
  const [phone, setPhone] = useState(initialData?.phone || "+234 80 9876 5432");
  const [pin, setPin] = useState(initialData?.pin_code || "");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError("Please complete all profile details to establish operational identity.");
      return;
    }
    if (pin.length !== 4 || isNaN(Number(pin))) {
      setError("Every identity must hold exactly one 4-digit security PIN for operational authentication.");
      return;
    }
    setError("");
    onNext({
      ceo: { full_name: fullName, phone, email, pin_code: pin }
    });
  };

  return (
    <div className="space-y-6">
      <div className="border border-slate-800 bg-slate-900/40 p-5 rounded-xl space-y-2">
        <div className="flex items-center gap-2 text-[#c46210] font-mono text-xs">
          <ShieldAlert className="w-4 h-4 text-[#c46210]" />
          <span>AUTHORITY: LEVEL_100 (SUPERADMIN)</span>
          <span className="text-slate-600">|</span>
          <span>TERRITORY: IDENTITY</span>
        </div>
        <h2 className="font-display font-bold text-2xl text-slate-100 uppercase tracking-tight">
          Step 2: Assign Business CEO Identity
        </h2>
        <p className="text-sm text-slate-400">
          The Platform SuperAdmin invites and designates a Chief Executive Officer. CEO level (Level 80) holds total business ownership, revenue control, and general compliance.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              CEO Full Legal Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                type="text"
                placeholder="e.g. Mazi Mfventures"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-800 rounded-lg py-2.5 pl-11 pr-4 text-slate-200 focus:outline-none focus:border-[#c46210] transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-[#c46210] uppercase tracking-wider">
              Verification 4-Digit PIN Code
            </label>
            <div className="relative">
              <Key className="absolute left-3 top-3 w-5 h-5 text-[#c46210]" />
              <input
                type="password"
                maxLength={4}
                placeholder="e.g. 1942"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                className="w-full bg-[#0f172a] border border-[#c46210]/40 rounded-lg py-2.5 pl-11 pr-4 text-slate-200 placeholder-slate-700 font-mono tracking-widest text-lg focus:outline-none focus:border-[#c46210] transition-colors"
                required
              />
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              Used strictly for fast high-risk overrides, close shift actions, and payment signoffs.
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              Corporate Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-800 rounded-lg py-2.5 pl-11 pr-4 text-slate-200 focus:outline-none focus:border-[#c46210] transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              Direct Contact Line
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-800 rounded-lg py-2.5 pl-11 pr-4 text-slate-200 focus:outline-none focus:border-[#c46210] transition-colors"
                required
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono p-3.5 rounded-lg">
            CRITICAL WARNING: {error}
          </div>
        )}

        <div className="bg-[#1e293b]/30 border border-slate-800/80 p-4 rounded-lg font-mono text-xs text-slate-400 space-y-1">
          <p className="text-slate-300 font-bold mb-1">IDENTITY LAW COMPLIANCE:</p>
          <p>• Automatically triggers single mapping linkage of Auth Identifiers into Table: <span className="text-[#c46210]">staff_profiles</span></p>
          <p>• Binds role hierarchy level down to <span className="text-slate-200 font-bold">ceo = 80</span> with creator authorization constraints intact.</p>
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
            type="submit"
            className="group flex items-center gap-2 bg-[#c46210] hover:bg-[#c46210]/95 text-white font-mono text-sm uppercase font-bold tracking-wider px-6 py-3 rounded-lg transition-transform duration-300 hover:translate-x-1"
          >
            <span>Proceed to Org Structure</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </form>
    </div>
  );
}
