import { Lightbulb, Tv, Fan, Refrigerator, Plug, Sun, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const energyTips = [
  {
    icon: Lightbulb,
    title: "Switch to LED Lighting",
    description: "LED bulbs use 75% less energy and last 25 times longer than incandescent bulbs.",
    savings: "₹500/month",
    difficulty: "Easy",
    steps: [
      "Replace all incandescent bulbs with LED",
      "Choose warm white (2700K) for living areas",
      "Use motion sensors in bathrooms and closets",
    ],
  },
  {
    icon: Fan,
    title: "Optimize AC Usage",
    description: "Air conditioners are the biggest energy consumers. Small changes make big impact.",
    savings: "₹1,000/month",
    difficulty: "Easy",
    steps: [
      "Set thermostat to 24°C instead of 18°C",
      "Clean filters monthly for efficiency",
      "Use ceiling fans to distribute cool air",
      "Close doors and windows when AC is on",
    ],
  },
  {
    icon: Refrigerator,
    title: "Refrigerator Efficiency",
    description: "Your fridge runs 24/7. Optimize it for continuous savings.",
    savings: "₹300/month",
    difficulty: "Easy",
    steps: [
      "Keep temperature at 3-4°C for fridge, -18°C for freezer",
      "Don't overfill or leave doors open",
      "Clean coils every 6 months",
      "Keep away from heat sources",
    ],
  },
  {
    icon: Tv,
    title: "Manage Electronics",
    description: "Electronics consume power even when 'off'. Eliminate phantom loads.",
    savings: "₹200/month",
    difficulty: "Medium",
    steps: [
      "Unplug chargers when not in use",
      "Use power strips with on/off switches",
      "Enable power-saving modes on devices",
      "Turn off gaming consoles completely",
    ],
  },
  {
    icon: Sun,
    title: "Use Natural Light",
    description: "Maximize daylight to reduce artificial lighting needs.",
    savings: "₹150/month",
    difficulty: "Easy",
    steps: [
      "Open curtains during daytime",
      "Use light-colored walls to reflect light",
      "Place workspaces near windows",
      "Install skylights in dark areas",
    ],
  },
  {
    icon: Plug,
    title: "Smart Power Management",
    description: "Invest in smart devices for automated energy savings.",
    savings: "₹400/month",
    difficulty: "Advanced",
    steps: [
      "Install smart plugs for scheduling",
      "Use programmable thermostats",
      "Consider solar panels for long-term savings",
      "Upgrade to 5-star rated appliances",
    ],
  },
];

export function EnergyTips() {
  const [expandedTip, setExpandedTip] = useState<string | null>(null);

  return (
    <section className="page-section">
      <div className="container">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-amber-600" />
          </div>
          <h2 className="section-title mb-0">Energy Saving Tips</h2>
        </div>
        <p className="section-subtitle mb-8">
          Reduce your electricity consumption with these proven strategies.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {energyTips.map((tip) => (
            <div 
              key={tip.title}
              className={cn(
                "p-6 rounded-2xl border-2 transition-all cursor-pointer",
                expandedTip === tip.title 
                  ? "bg-amber-50 border-amber-300 shadow-lg" 
                  : "bg-card border-border hover:border-amber-200"
              )}
              onClick={() => setExpandedTip(expandedTip === tip.title ? null : tip.title)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                  <tip.icon className="w-6 h-6 text-amber-600" />
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-lg font-bold text-primary">{tip.savings}</span>
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full",
                    tip.difficulty === "Easy" && "bg-emerald-100 text-emerald-700",
                    tip.difficulty === "Medium" && "bg-amber-100 text-amber-700",
                    tip.difficulty === "Advanced" && "bg-purple-100 text-purple-700",
                  )}>
                    {tip.difficulty}
                  </span>
                </div>
              </div>

              <h3 className="font-semibold text-foreground mb-2">{tip.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{tip.description}</p>

              {expandedTip === tip.title && (
                <div className="mt-4 pt-4 border-t border-amber-200 animate-fade-in">
                  <h4 className="text-sm font-semibold text-foreground mb-3">How to do it:</h4>
                  <ul className="space-y-2">
                    {tip.steps.map((step, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                        <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
