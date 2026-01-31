import { Factory, Car, Flame, Construction, Leaf } from "lucide-react";

const sources = [
  {
    icon: Car,
    title: "Vehicle Emissions",
    description: "Cars, trucks, and two-wheelers release CO, NOx, and particulate matter",
    impact: "High",
    color: "text-orange-600 bg-orange-100",
  },
  {
    icon: Factory,
    title: "Industrial Pollution",
    description: "Factories emit SO2, heavy metals, and volatile organic compounds",
    impact: "High",
    color: "text-red-600 bg-red-100",
  },
  {
    icon: Construction,
    title: "Construction Dust",
    description: "Building activities create fine dust and PM10 particles",
    impact: "Medium",
    color: "text-amber-600 bg-amber-100",
  },
  {
    icon: Flame,
    title: "Burning Waste",
    description: "Open burning releases toxic fumes and dioxins",
    impact: "High",
    color: "text-red-600 bg-red-100",
  },
  {
    icon: Leaf,
    title: "Natural Sources",
    description: "Pollen, dust storms, and wildfires during certain seasons",
    impact: "Variable",
    color: "text-green-600 bg-green-100",
  },
];

export function PollutionSources() {
  return (
    <section className="page-section bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="section-title">Common Pollution Sources</h2>
          <p className="section-subtitle mx-auto">
            Understanding where pollution comes from helps us take targeted action to improve air quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sources.map((source) => (
            <div 
              key={source.title}
              className="p-6 rounded-2xl bg-card border border-border hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 rounded-xl ${source.color} flex items-center justify-center mb-4`}>
                <source.icon className="w-6 h-6" />
              </div>
              
              <h3 className="font-semibold text-foreground mb-2">{source.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{source.description}</p>
              
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Impact Level:</span>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  source.impact === "High" 
                    ? "bg-red-100 text-red-700" 
                    : source.impact === "Medium"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-blue-100 text-blue-700"
                }`}>
                  {source.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
