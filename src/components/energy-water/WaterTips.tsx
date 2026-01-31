import { Droplets, ShowerHead, Flower2, Shirt, Utensils, Wrench, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const waterTips = [
  {
    icon: Wrench,
    title: "Fix Leaky Taps",
    description: "A dripping tap wastes up to 20 liters per day. Fix leaks immediately.",
    savings: "20L/day",
    difficulty: "Easy",
    steps: [
      "Check all taps weekly for drips",
      "Replace worn washers (costs ₹20-50)",
      "Install aerators to reduce flow",
      "Report community leaks to authorities",
    ],
  },
  {
    icon: ShowerHead,
    title: "Shorter Showers",
    description: "Reducing shower time by 2 minutes saves 20 liters per shower.",
    savings: "40L/day",
    difficulty: "Easy",
    steps: [
      "Set a 5-minute shower timer",
      "Turn off water while soaping",
      "Install low-flow showerheads",
      "Consider bucket baths (saves 80L)",
    ],
  },
  {
    icon: Utensils,
    title: "Kitchen Water Wisdom",
    description: "The kitchen uses 10% of household water. Optimize your usage.",
    savings: "30L/day",
    difficulty: "Easy",
    steps: [
      "Don't run water while scrubbing dishes",
      "Use a basin instead of running tap",
      "Collect vegetable wash water for plants",
      "Run dishwasher only when full",
    ],
  },
  {
    icon: Shirt,
    title: "Laundry Efficiency",
    description: "Washing machines use 50-100 liters per load. Maximize each wash.",
    savings: "50L/week",
    difficulty: "Easy",
    steps: [
      "Wash only full loads",
      "Use appropriate water level setting",
      "Reuse final rinse water for mopping",
      "Choose eco-mode when available",
    ],
  },
  {
    icon: Flower2,
    title: "Garden & Plants",
    description: "Smart watering techniques can reduce garden water use by 50%.",
    savings: "50L/week",
    difficulty: "Medium",
    steps: [
      "Water early morning or evening",
      "Use drip irrigation instead of sprinklers",
      "Mulch plants to retain moisture",
      "Collect rainwater in barrels",
    ],
  },
  {
    icon: Droplets,
    title: "Reuse & Recycle Water",
    description: "Greywater from sinks can be safely reused for non-potable purposes.",
    savings: "30L/day",
    difficulty: "Advanced",
    steps: [
      "Collect AC condensate for plants",
      "Use RO reject water for cleaning",
      "Install greywater recycling system",
      "Harvest rainwater for garden use",
    ],
  },
];

export function WaterTips() {
  const [expandedTip, setExpandedTip] = useState<string | null>(null);

  return (
    <section className="page-section bg-gradient-to-b from-cyan-50/50 to-background">
      <div className="container">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center">
            <Droplets className="w-5 h-5 text-cyan-600" />
          </div>
          <h2 className="section-title mb-0">Water Conservation Tips</h2>
        </div>
        <p className="section-subtitle mb-8">
          Every drop counts. Save water with these simple daily habits.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {waterTips.map((tip) => (
            <div 
              key={tip.title}
              className={cn(
                "p-6 rounded-2xl border-2 transition-all cursor-pointer",
                expandedTip === tip.title 
                  ? "bg-cyan-50 border-cyan-300 shadow-lg" 
                  : "bg-card border-border hover:border-cyan-200"
              )}
              onClick={() => setExpandedTip(expandedTip === tip.title ? null : tip.title)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-100 flex items-center justify-center">
                  <tip.icon className="w-6 h-6 text-cyan-600" />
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
                <div className="mt-4 pt-4 border-t border-cyan-200 animate-fade-in">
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
