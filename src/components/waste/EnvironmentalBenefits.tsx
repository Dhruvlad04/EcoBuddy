import { TreePine, Droplet, Factory, Mountain } from "lucide-react";

const benefits = [
  {
    icon: TreePine,
    stat: "17",
    unit: "trees saved",
    description: "per ton of paper recycled",
    color: "text-emerald-600 bg-emerald-100",
  },
  {
    icon: Droplet,
    stat: "7,000",
    unit: "gallons of water",
    description: "saved per ton of paper recycled",
    color: "text-blue-600 bg-blue-100",
  },
  {
    icon: Factory,
    stat: "95%",
    unit: "less energy",
    description: "used when recycling aluminum vs new",
    color: "text-amber-600 bg-amber-100",
  },
  {
    icon: Mountain,
    stat: "75%",
    unit: "less landfill",
    description: "space needed with proper segregation",
    color: "text-purple-600 bg-purple-100",
  },
];

export function EnvironmentalBenefits() {
  return (
    <section className="page-section bg-gradient-to-b from-emerald-50/50 to-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="section-title">Your Impact Matters</h2>
          <p className="section-subtitle mx-auto">
            When you segregate waste properly, these are the real-world benefits.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <div 
              key={benefit.description}
              className="p-6 rounded-2xl bg-card border border-border text-center"
            >
              <div className={`w-16 h-16 rounded-2xl ${benefit.color} flex items-center justify-center mx-auto mb-4`}>
                <benefit.icon className="w-8 h-8" />
              </div>
              <p className="text-4xl font-bold text-primary">{benefit.stat}</p>
              <p className="text-sm font-semibold text-foreground">{benefit.unit}</p>
              <p className="text-xs text-muted-foreground mt-2">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-primary to-accent text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h3>
          <p className="max-w-2xl mx-auto mb-6 opacity-90">
            Start with one small change today. Set up separate bins at home, teach your family, 
            and spread the word in your community. Together, we can create cleaner neighborhoods.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-6 py-3 rounded-full bg-white/20 text-sm font-medium">
              🟢 Green for Wet
            </span>
            <span className="px-6 py-3 rounded-full bg-white/20 text-sm font-medium">
              🔵 Blue for Dry
            </span>
            <span className="px-6 py-3 rounded-full bg-white/20 text-sm font-medium">
              🟡 Yellow for E-Waste
            </span>
            <span className="px-6 py-3 rounded-full bg-white/20 text-sm font-medium">
              🔴 Red for Hazardous
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
