import React, { useState } from "react";
import { Briefcase, MapPin, Phone, ArrowRight, ShieldCheck } from "lucide-react";

interface Step1Props {
  onNext: (data: { business: { name: string; category: string; phone: string; city: string; slug: string } }) => void;
  initialData?: any;
}

export function Step1Business({ onNext, initialData }: Step1Props) {
  const [name, setName] = useState(initialData?.name || "");
  const [category, setCategory] = useState(initialData?.category || "Restaurant & Bar VIP Lounge");
  const [phone, setPhone] = useState(initialData?.phone || "+234 81 1234 5678");
  const [city, setCity] = useState(initialData?.city || "Lagos (Victoria Island)");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Business Name is strictly required to establish organizational core.");
      return;
    }
    setError("");
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    onNext({
      business: { name, category, phone, city, slug }
    });
  };

  return (
    <div className="space-y-6">
      <div className="border border-slate-800 bg-slate-900/40 p-5 rounded-xl space-y-2">
        <div className="flex items-center gap-2 text-[#c46210] font-mono text-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>AUTHORITY: LEVEL_100 (SUPERADMIN)</span>
          <span className="text-slate-600">|</span>
          <span>TERRITORY: BUSINESS</span>
        </div>
        <h2 className="font-display font-bold text-2xl text-slate-100 uppercase tracking-tight">
          Step 1: Instantiation of Root Business
        </h2>
        <p className="text-sm text-slate-400">
          SuperAdmin level authority is required to create a new commercial entity. Every operating branch inherits this baseline record structure.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              Business Name
            </label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                type="text"
                placeholder="e.g. 1Side Restaurant & Bar"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                className="w-full bg-[#0f172a] border border-slate-800 rounded-lg py-2.5 pl-11 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#c46210] transition-colors"
              />
            </div>
            {error && <p className="text-xs text-red-400 font-mono">{error}</p>}
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              Business Specialty Category
            </label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-800 rounded-lg py-2.5 pl-11 pr-4 text-slate-200 focus:outline-none focus:border-[#c46210] transition-colors"
              >
                <option value="Restaurant & Bar VIP Lounge">Restaurant & Bar Lounge</option>
                <option value="Executive Premium Hotel & Resort">Executive Luxury Hotel</option>
                <option value="Ocean View Beachside Cabin & Resort">Beachside Resort</option>
                <option value="Nightlife Energy Club & Lounge">Nightlife Lounge & Club</option>
                <option value="High Volume Franchise Food Court">Franchise Café & Fast Food</option>
                <option value="Premium Retail Superstore">Hospitality & Retail Superstore</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              Headquarters Telephone
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-800 rounded-lg py-2.5 pl-11 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#c46210] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
              Primary Corporate District
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-800 rounded-lg py-2.5 pl-11 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#c46210] transition-colors"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#1e293b]/30 border border-slate-800/80 p-4 rounded-lg font-mono text-xs text-slate-400 space-y-1">
          <p className="text-slate-300 font-bold mb-1">CONSTITUTIONAL BOUNDARY VERIFICATION:</p>
          <p>• Creates master record inside Certified Source Table: <span className="text-[#c46210]">businesses</span></p>
          <p>• Initiates unique company slug: <span className="text-slate-200 font-bold">{name ? name.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "[pending]"}</span></p>
          <p>• Maps global organizational membership coordinates strictly down to child branches.</p>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="group flex items-center gap-2 bg-[#c46210] hover:bg-[#c46210]/95 text-white font-mono text-sm uppercase font-bold tracking-wider px-6 py-3 rounded-lg transition-transform duration-300 hover:translate-x-1"
          >
            <span>Proceed to Creator Setup</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </form>
    </div>
  );
}
