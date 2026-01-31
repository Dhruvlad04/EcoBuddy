import { Check, Home, Bike, Leaf, Users } from "lucide-react";

const actionCategories = [
  {
    icon: Home,
    title: "At Home",
    actions: [
      "Use air purifiers with HEPA filters",
      "Keep windows closed on high AQI days",
      "Add indoor plants like snake plant & peace lily",
      "Avoid burning candles or incense indoors",
      "Use exhaust fans while cooking",
    ],
    color: "bg-blue-500",
  },
  {
    icon: Bike,
    title: "Transportation",
    actions: [
      "Use public transport or carpool",
      "Walk or cycle for short distances",
      "Maintain your vehicle regularly",
      "Avoid idling your engine",
      "Consider electric vehicles",
    ],
    color: "bg-emerald-500",
  },
  {
    icon: Leaf,
    title: "Lifestyle",
    actions: [
      "Check AQI before outdoor activities",
      "Wear N95 masks on bad air days",
      "Exercise indoors when AQI is high",
      "Stay hydrated to help flush toxins",
      "Get regular health checkups",
    ],
    color: "bg-purple-500",
  },
  {
    icon: Users,
    title: "Community Action",
    actions: [
      "Report illegal burning and pollution",
      "Participate in tree plantation drives",
      "Advocate for clean air policies",
      "Support local environmental groups",
      "Educate others about air quality",
    ],
    color: "bg-amber-500",
  },
];

export function ActionSteps() {
  return (
    <section className="page-section bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="section-title">Take Action Today</h2>
          <p className="section-subtitle mx-auto">
            Small changes by individuals add up to big improvements for everyone. Here's how you can help.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {actionCategories.map((category) => (
            <div 
              key={category.title}
              className="p-6 rounded-2xl bg-card border border-border"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center text-white`}>
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
              </div>
              
              <ul className="space-y-3">
                {category.actions.map((action, index) => (
                  <li key={index} className="eco-checklist-item">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{action}</span>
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
