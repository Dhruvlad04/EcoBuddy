import { Apple, Newspaper, Smartphone, AlertTriangle } from "lucide-react";

const categories = [
  {
    name: "Wet Waste",
    icon: Apple,
    color: "waste-wet",
    binColor: "bg-green-500",
    description: "Biodegradable organic matter that can be composted",
    examples: [
      "Food scraps & leftovers",
      "Fruit & vegetable peels",
      "Tea bags & coffee grounds",
      "Eggshells",
      "Garden waste & leaves",
      "Flowers",
    ],
    tips: "Keep wet waste separate to enable composting. It can become nutrient-rich soil!",
  },
  {
    name: "Dry Waste",
    icon: Newspaper,
    color: "waste-dry",
    binColor: "bg-blue-500",
    description: "Recyclable materials that are not biodegradable",
    examples: [
      "Paper & cardboard",
      "Plastic bottles & containers",
      "Metal cans & foil",
      "Glass bottles & jars",
      "Packaging materials",
      "Cloth & fabric scraps",
    ],
    tips: "Rinse containers before disposal. Clean recyclables have higher value!",
  },
  {
    name: "E-Waste",
    icon: Smartphone,
    color: "waste-ewaste",
    binColor: "bg-amber-500",
    description: "Electronic devices and components requiring special handling",
    examples: [
      "Old phones & tablets",
      "Batteries (all types)",
      "Chargers & cables",
      "Computer parts",
      "Light bulbs (CFL/LED)",
      "Small appliances",
    ],
    tips: "Never throw in regular bins! Take to authorized e-waste collection centers.",
  },
  {
    name: "Hazardous Waste",
    icon: AlertTriangle,
    color: "waste-hazardous",
    binColor: "bg-red-500",
    description: "Toxic materials that can harm health and environment",
    examples: [
      "Medicines & syringes",
      "Paints & chemicals",
      "Pesticides & insecticides",
      "Cleaning agents",
      "Motor oil & fuel",
      "Thermometers",
    ],
    tips: "Store safely away from children. Dispose only at designated collection points.",
  },
];

export function WasteCategories() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="section-title">Know Your Waste Categories</h2>
          <p className="section-subtitle mx-auto">
            Understanding the four main waste categories is essential for proper segregation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <div 
              key={category.name}
              className={`p-6 rounded-2xl ${category.color}`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-14 h-14 rounded-2xl ${category.binColor} flex items-center justify-center text-white shadow-lg`}>
                  <category.icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-foreground mb-2">Common Examples:</h4>
                <div className="flex flex-wrap gap-2">
                  {category.examples.map((example) => (
                    <span 
                      key={example}
                      className="px-3 py-1 rounded-full bg-white/70 text-sm text-foreground"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/50">
                <p className="text-sm text-foreground">💡 <strong>Tip:</strong> {category.tips}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
