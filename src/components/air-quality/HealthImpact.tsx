import { Heart, Brain, Baby, Trees } from "lucide-react";

const impacts = [
  {
    icon: Heart,
    title: "Cardiovascular Health",
    effects: [
      "Increased risk of heart attacks",
      "Higher blood pressure",
      "Irregular heartbeat",
    ],
    color: "text-red-500 bg-red-50 border-red-200",
  },
  {
    icon: Brain,
    title: "Respiratory System",
    effects: [
      "Asthma attacks and wheezing",
      "Reduced lung function",
      "Chronic bronchitis",
    ],
    color: "text-sky-500 bg-sky-50 border-sky-200",
  },
  {
    icon: Baby,
    title: "Vulnerable Groups",
    effects: [
      "Children: Developmental issues",
      "Elderly: Worsened conditions",
      "Pregnant women: Birth complications",
    ],
    color: "text-purple-500 bg-purple-50 border-purple-200",
  },
  {
    icon: Trees,
    title: "Environmental Impact",
    effects: [
      "Reduced crop yields",
      "Acid rain damage",
      "Ecosystem disruption",
    ],
    color: "text-emerald-500 bg-emerald-50 border-emerald-200",
  },
];

export function HealthImpact() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="section-title">Health & Environmental Impact</h2>
          <p className="section-subtitle mx-auto">
            Poor air quality affects both human health and the environment. Here's what you need to know.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {impacts.map((impact) => (
            <div 
              key={impact.title}
              className={`p-6 rounded-2xl border-2 ${impact.color}`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/80 flex items-center justify-center shadow-sm">
                  <impact.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{impact.title}</h3>
              </div>
              
              <ul className="space-y-2">
                {impact.effects.map((effect, index) => (
                  <li key={index} className="flex items-center gap-3 text-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                    <span className="text-sm">{effect}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
