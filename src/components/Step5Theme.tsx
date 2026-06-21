import React, { useState } from "react";
import { ArrowRight, ArrowLeft, Paintbrush, LayoutDashboard, QrCode, Monitor } from "lucide-react";

interface Step5Props {
  onNext: (data: { theme: string }) => void;
  onBack: () => void;
  initialTheme?: string | null;
  blueprint?: string | null;
}

export function Step5Theme({ onNext, onBack, initialTheme, blueprint }: Step5Props) {
  const [selectedTheme, setSelectedTheme] = useState(initialTheme || "executive");
  const [currentTab, setCurrentTab] = useState<"homepage" | "dashboard" | "qr">("homepage");

  const themes = [
    {
      id: "executive",
      name: "Executive Luxury Slate",
      subName: "Certified Master Theme",
      primaryColor: "bg-[#c46210]",
      border: "border-[#c46210]/40",
      description: "Generous deep slate negatives, sharp Burnt Ochre accents, architectural tracking, and rigid container controls. Promotes total authority and focus.",
      previewText: "Executive premium style."
    },
    {
      id: "luxury",
      name: "Grand Champagne Gold",
      subName: "Ultra-Premium Hospitality",
      primaryColor: "bg-amber-400",
      border: "border-amber-400/40",
      description: "Warm gold lines, royal dark outlines, smooth backdrop blur systems, and expansive paddings. Maximizes guest luxury conversion, perfectly suited for first-class lounges.",
      previewText: "Grand Luxury style."
    },
    {
      id: "modern",
      name: "Cyberpunk Neon Mint",
      subName: "High-Energy Nightlife",
      primaryColor: "bg-emerald-400",
      border: "border-emerald-400/40",
      description: "Tactile card layers, sharp emerald highlight buttons, glow details, and dynamic status feeds. Highly engaging for cocktail bars and fast-paced clubs.",
      previewText: "High contrast modern style."
    },
    {
      id: "classic",
      name: "Traditional Vintage Wood",
      subName: "Heritage Fine Dining",
      primaryColor: "bg-orange-600",
      border: "border-orange-600/40",
      description: "Nostalgic elements, warm wood accent colors, serif header text structures, and comfortable alignments. Ideal for authentic traditional grills and standard dining rooms.",
      previewText: "Comfortable classic style."
    },
    {
      id: "dark_mode",
      name: "Twilight Pitch Black",
      subName: "Low-Light Night Optimized",
      primaryColor: "bg-[#25d366]",
      border: "border-slate-800",
      description: "Absolute minimal pitch-back backdrop to preserve eye safety, crisp white details, and active WhatsApp checkout indicators. Maximizes conversion under low club light.",
      previewText: "Absolute dark mode optimized."
    }
  ];

  const getActiveThemeData = () => {
    return themes.find((t) => t.id === selectedTheme) || themes[0];
  };

  const activeTheme = getActiveThemeData();

  return (
    <div className="space-y-6">
      <div className="border border-slate-800 bg-slate-900/40 p-5 rounded-xl space-y-2">
        <div className="flex items-center gap-2 text-[#c46210] font-mono text-xs">
          <Paintbrush className="w-4 h-4 text-[#c46210]" />
          <span>AUTHORITY: LEVEL_80 (CEO)</span>
          <span className="text-slate-600">|</span>
          <span>TERRITORY: THEME_ENGINE</span>
        </div>
        <h2 className="font-display font-bold text-2xl text-slate-100 uppercase tracking-tight">
          Step 5: Brand Identity & Theme Engine Setup
        </h2>
        <p className="text-sm text-slate-400">
          The Theme Selected shapes the visual style, typography weights, and color configurations globally. It modifies presentation but never overrides basic authority rules.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Theme List Card */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-xs font-mono text-slate-500 uppercase tracking-wider">
            Available Brand presets
          </h3>
          <div className="space-y-3">
            {themes.map((t) => {
              const isActive = t.id === selectedTheme;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTheme(t.id)}
                  className={`w-full text-left p-4 rounded-xl border flex items-center gap-4 transition-all duration-300 relative group cursor-pointer ${
                    isActive
                      ? "border-[#c46210] bg-[#c46210]/15"
                      : "border-slate-800/80 bg-slate-900/20 hover:border-slate-700/80"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-slate-900 border ${isActive ? "border-[#c46210]/40 text-[#c46210]" : "border-slate-800 text-slate-500"}`}>
                    <div className={`w-3.5 h-3.5 rounded-full ${t.primaryColor}`} />
                  </div>
                  <div className="flex-1">
                    <span className="font-display font-bold text-xs text-slate-200 block">
                      {t.name}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono tracking-wide uppercase">
                      {t.subName}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-400 font-sans italic leading-relaxed py-2">
            Selected Identity Preset: <strong className="text-slate-100">{activeTheme.name}</strong>. {activeTheme.description}
          </p>
        </div>

        {/* Live Presentation Preview Panel */}
        <div className="lg:col-span-7 flex flex-col border border-slate-800 bg-slate-900/10 rounded-xl overflow-hidden min-h-[420px]">
          {/* Header Preview Controls */}
          <div className="bg-[#0f172a]/60 border-b border-slate-800 p-4 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Monitor className="w-4 h-4 text-[#c46210]" />
              Interactive Experience Previewer
            </span>

            {/* Tab Selectors */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-850 gap-1 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setCurrentTab("homepage")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition ${currentTab === "homepage" ? "bg-slate-800 text-slate-100 font-bold" : "text-slate-500 hover:text-slate-300"}`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Homepage</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentTab("dashboard")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition ${currentTab === "dashboard" ? "bg-slate-800 text-slate-100 font-bold" : "text-slate-500 hover:text-slate-300"}`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentTab("qr")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition ${currentTab === "qr" ? "bg-slate-800 text-slate-100 font-bold" : "text-slate-500 hover:text-slate-300"}`}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>QR menu</span>
              </button>
            </div>
          </div>

          {/* Presentation Arena */}
          <div className="flex-1 p-6 relative flex flex-col justify-center bg-slate-950/40">
            {currentTab === "homepage" && (
              <div className="space-y-4 max-w-md mx-auto w-full border border-slate-800 bg-slate-900/60 p-5 rounded-xl shadow-xl">
                <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span>LOGO: 1SIDE RESTOBAR</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#25d366]"></span>VERIFIED SERVICE ACTIVE</span>
                </div>
                {/* Hero Header */}
                <div className="space-y-2 py-4 border-y border-slate-800/80">
                  <h1 className="font-display font-extrabold text-2xl tracking-tighter text-slate-100 leading-none">
                    ARRIVE. EXHALE. <span className="text-[#c46210] font-mono font-normal">NO STORIES.</span>
                  </h1>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    Premium Dining & Executive Hospitality structured to execute the CARSS system safely.
                  </p>
                </div>
                {/* CTA Action button */}
                <button
                  type="button"
                  className={`w-full flex items-center justify-center gap-2 p-2.5 rounded text-xs font-mono font-bold uppercase tracking-wider text-slate-950 transition-colors ${activeTheme.primaryColor} hover:bg-opacity-90`}
                >
                  Browse Live Catalog
                </button>
              </div>
            )}

            {currentTab === "dashboard" && (
              <div className="space-y-4 max-w-xl mx-auto w-full">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="border border-slate-800 bg-slate-900/30 p-3 rounded-lg space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase">
                      Cumulative Revenue
                    </span>
                    <span className="font-mono text-slate-200 font-bold text-sm">
                      ₦8,450,000.00
                    </span>
                  </div>
                  <div className="border border-slate-800 bg-slate-900/30 p-3 rounded-lg space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase">
                      Active Shift Variance
                    </span>
                    <span className="font-mono text-emerald-400 font-bold text-sm">
                      0.00 (Healthy)
                    </span>
                  </div>
                  <div className="border border-slate-800 bg-slate-900/30 p-3 rounded-lg space-y-1 col-span-2 md:col-span-1">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase">
                      Table Signal States
                    </span>
                    <span className="font-mono text-[#c46210] font-bold text-xs block uppercase">
                      5 Active ordering
                    </span>
                  </div>
                </div>

                <div className="border border-slate-800/80 bg-slate-900/40 p-4 rounded-xl space-y-2">
                  <h4 className="text-xs font-mono text-slate-300 font-bold uppercase tracking-wide">
                    Live Revenue Stream Tracker
                  </h4>
                  <div className="h-20 bg-slate-950/60 rounded flex items-end justify-between p-2 relative gap-1 border border-slate-900">
                    <div className="bg-[#c46210] w-[15%] h-[30%] rounded-t" />
                    <div className="bg-[#c46210] w-[15%] h-[60%] rounded-t animate-pulse" />
                    <div className="bg-slate-800 w-[15%] h-[40%] rounded-t" />
                    <div className="bg-[#c46210] w-[15%] h-[85%] rounded-t" />
                    <div className="bg-[#25d366] w-[15%] h-[95%] rounded-t animate-pulse" />
                    <span className="absolute bottom-1 right-2 text-[9px] font-mono text-slate-500">
                      SECURE FLOW COMPLIANCE
                    </span>
                  </div>
                </div>
              </div>
            )}

            {currentTab === "qr" && (
              <div className="space-y-4 max-w-sm mx-auto w-full border border-slate-850 bg-slate-900/80 p-4 rounded-xl">
                <div className="text-center space-y-1 border-b border-slate-800 pb-3">
                  <span className="px-2 py-0.5 bg-slate-800 border border-slate-700/60 rounded-full text-[9px] font-mono text-slate-400">
                    TABLE SEATING ID: VIP-2
                  </span>
                  <h3 className="font-display font-bold text-[#c46210] text-sm uppercase">
                    Self-Service QR Menu
                  </h3>
                </div>

                <div className="space-y-2">
                  <div className="bg-slate-950/50 p-2.5 rounded border border-slate-900 flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-mono font-bold text-slate-200">Goat Pepper Soup</h4>
                      <p className="text-[10px] text-slate-500">Traditional spicy stock base</p>
                    </div>
                    <span className="font-mono text-slate-300">₦8,500</span>
                  </div>

                  <div className="bg-slate-950/50 p-2.5 rounded border border-slate-900 flex justify-between items-center text-xs opacity-60">
                    <div>
                      <h4 className="font-mono font-bold text-slate-200">Suya Platters (Chef Selection)</h4>
                      <p className="text-[10px] text-slate-500">Out of Stock tonight</p>
                    </div>
                    <span className="font-mono text-rose-500 text-[10px] tracking-wider uppercase font-bold">SOLD OUT</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-1.5 bg-[#25d366] hover:bg-[#25d366]/90 text-slate-950 font-mono text-xs font-bold uppercase py-2 rounded"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Verify Basket on WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        </div>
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
          onClick={() => onNext({ theme: selectedTheme })}
          className="group flex items-center gap-2 bg-[#c46210] hover:bg-[#c46210]/95 text-white font-mono text-sm uppercase font-bold tracking-wider px-6 py-3 rounded-lg transition-transform duration-300 hover:translate-x-1"
        >
          <span>Proceed to Catalog setup</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
