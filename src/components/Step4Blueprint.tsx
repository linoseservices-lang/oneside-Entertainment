import React from "react";
import { ArrowRight, ArrowLeft, Hotel, GlassWater, Trophy, Compass, ShoppingBag, Utensils } from "lucide-react";

interface Step4Props {
  onNext: (data: { blueprint: string }) => void;
  onBack: () => void;
  initialBlueprint?: string | null;
}

export function Step4Blueprint({ onNext, onBack, initialBlueprint }: Step4Props) {
  const selectedBlueprint = initialBlueprint || "restaurant";

  const blueprints = [
    {
      id: "restaurant",
      name: "Restaurant Blueprint",
      description: "Optimized for dine-in & takeaway. Features live physical table mapping, category menus (pepper soup, grills, Traditional), guest self-service QR sessions, and kitchen order statuses.",
      icon: Utensils,
      color: "from-amber-500/20 to-amber-900/20",
    },
    {
      id: "bar",
      name: "Bar & Nightclub Blueprint",
      description: "Engineered for high-velocity beverage sales. Features premium bottle showcase displays, champagne section, interactive table bottle service reservations, and shift inventory controls.",
      icon: GlassWater,
      color: "from-orange-500/20 to-orange-900/20",
    },
    {
      id: "lounge",
      name: "Exclusive Lounge Blueprint",
      description: "Designed for premium VIP hospitality. Features reservations-only seating logic, membership package trackers, exclusive visual themes, and high-margin average ticket metrics.",
      icon: Trophy,
      color: "from-purple-500/20 to-purple-900/20",
    },
    {
      id: "hotel",
      name: "Hotel & Lodging Blueprint",
      description: "Structured around room inventories. Features property availability calendars, guest check-in/check-out registries, housekeeping status queues, and nightly rate schedules.",
      icon: Hotel,
      color: "from-blue-500/20 to-blue-900/20",
    },
    {
      id: "resort",
      name: "Multi-Resource Resort Blueprint",
      description: "Built for diverse experiences. Integrates private beach villas, wellness facilities, spa bookings, conference center rentals, and multi-warehouse supply chain trackers.",
      icon: Compass,
      color: "from-emerald-500/20 to-emerald-900/20",
    },
    {
      id: "retail",
      name: "Commerce Retail Blueprint",
      description: "For hybrid supermarket outlets. Displays raw product listings, barcode integration registers, custom checkout flows, and automated inventory depletion trackers.",
      icon: ShoppingBag,
      color: "from-rose-500/20 to-rose-900/20",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="border border-slate-800 bg-slate-900/40 p-5 rounded-xl space-y-2">
        <div className="flex items-center gap-2 text-[#c46210] font-mono text-xs">
          <Compass className="w-4 h-4 text-[#c46210]" />
          <span>AUTHORITY: LEVEL_80 (CEO)</span>
          <span className="text-slate-600">|</span>
          <span>TERRITORY: BLUEPRINTS</span>
        </div>
        <h2 className="font-display font-bold text-2xl text-slate-100 uppercase tracking-tight">
          Step 4: Select Hospitality Operating Blueprint
        </h2>
        <p className="text-sm text-slate-400">
          Selected blueprints drive localized guest navigation menus, active widgets, and analytics matrices. Authority rules and cash-flow tracking remain rigidly mapped globally.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {blueprints.map((bp) => {
          const Icon = bp.icon;
          const isSelected = selectedBlueprint === bp.id;
          return (
            <button
              key={bp.id}
              onClick={() => onNext({ blueprint: bp.id })}
              className={`text-left flex flex-col justify-between p-6 rounded-xl border transition-all duration-300 relative group cursor-pointer overflow-hidden ${
                isSelected
                  ? "border-[#c46210] bg-[#c46210]/10 shadow-[0_0_15px_rgba(196,98,16,0.15)]"
                  : "border-slate-800/80 bg-slate-900/20 hover:border-slate-700/80 hover:bg-slate-900/40"
              }`}
            >
              {/* Background Glow on hover */}
              <div className="absolute inset-0 bg-radial from-slate-800/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-4 relative z-10">
                <div className={`p-3 rounded-lg w-fit bg-slate-900 ${isSelected ? "text-[#c46210] border border-[#c46210]/30" : "text-slate-400 border border-slate-800"}`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <div>
                  <h3 className="font-display font-bold text-base text-slate-200">
                    {bp.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {bp.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono relative z-10 w-full">
                <span className={isSelected ? "text-[#c46210]" : "text-slate-500"}>
                  {isSelected ? "● CURRENTLY CONFIGURED" : "SELECT BLUEPRINT"}
                </span>
                <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? "text-[#c46210]" : "text-slate-500"}`} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-start pt-2">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 border border-slate-850 hover:bg-slate-800/20 text-slate-400 font-mono text-sm uppercase py-3 px-5 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>
    </div>
  );
}
