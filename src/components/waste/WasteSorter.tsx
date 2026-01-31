import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface WasteItem {
  name: string;
  category: "wet" | "dry" | "ewaste" | "hazardous";
  bin: string;
  tip: string;
}

const wasteDatabase: WasteItem[] = [
  { name: "Banana peel", category: "wet", bin: "Green Bin", tip: "Great for composting!" },
  { name: "Plastic bottle", category: "dry", bin: "Blue Bin", tip: "Rinse before disposal" },
  { name: "Old phone", category: "ewaste", bin: "E-Waste Center", tip: "Remove SIM card first" },
  { name: "Medicine", category: "hazardous", bin: "Hazardous Collection", tip: "Return to pharmacy" },
  { name: "Newspaper", category: "dry", bin: "Blue Bin", tip: "Bundle together for easy recycling" },
  { name: "Food scraps", category: "wet", bin: "Green Bin", tip: "Avoid meat/dairy in home compost" },
  { name: "Milk carton", category: "dry", bin: "Blue Bin", tip: "Rinse and flatten" },
  { name: "Battery", category: "ewaste", bin: "E-Waste Center", tip: "Never throw in regular trash" },
  { name: "Paint can", category: "hazardous", bin: "Hazardous Collection", tip: "Let dry completely first" },
  { name: "Coffee grounds", category: "wet", bin: "Green Bin", tip: "Excellent for garden soil" },
  { name: "Cardboard box", category: "dry", bin: "Blue Bin", tip: "Flatten to save space" },
  { name: "Light bulb", category: "ewaste", bin: "E-Waste Center", tip: "Handle carefully - may contain mercury" },
  { name: "Vegetable peels", category: "wet", bin: "Green Bin", tip: "Perfect for composting" },
  { name: "Glass bottle", category: "dry", bin: "Blue Bin", tip: "Remove cap, rinse clean" },
  { name: "Laptop", category: "ewaste", bin: "E-Waste Center", tip: "Wipe personal data first" },
  { name: "Cleaning spray", category: "hazardous", bin: "Hazardous Collection", tip: "Never mix chemicals" },
  { name: "Egg shells", category: "wet", bin: "Green Bin", tip: "Crush for faster composting" },
  { name: "Aluminum can", category: "dry", bin: "Blue Bin", tip: "Rinse and crush" },
  { name: "Charger cable", category: "ewaste", bin: "E-Waste Center", tip: "Collect all cables together" },
  { name: "Motor oil", category: "hazardous", bin: "Hazardous Collection", tip: "Take to auto shop" },
];

const categoryInfo = {
  wet: { color: "bg-green-100 border-green-300 text-green-800", emoji: "🟢" },
  dry: { color: "bg-blue-100 border-blue-300 text-blue-800", emoji: "🔵" },
  ewaste: { color: "bg-amber-100 border-amber-300 text-amber-800", emoji: "🟡" },
  hazardous: { color: "bg-red-100 border-red-300 text-red-800", emoji: "🔴" },
};

export function WasteSorter() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<WasteItem | null>(null);

  const handleSearch = (query: string) => {
    setSearch(query);
    if (query.length > 2) {
      const found = wasteDatabase.find(
        (item) => item.name.toLowerCase().includes(query.toLowerCase())
      );
      setResult(found || null);
    } else {
      setResult(null);
    }
  };

  const suggestedItems = wasteDatabase.slice(0, 8);

  return (
    <section className="page-section bg-secondary/30">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="section-title">Where Does This Go?</h2>
          <p className="section-subtitle mx-auto">
            Not sure which bin? Search for any item and we'll tell you exactly where it belongs.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          {/* Search Box */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Type an item (e.g., plastic bottle, banana peel)..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-12 py-6 text-lg rounded-2xl border-2 focus:border-primary"
            />
          </div>

          {/* Result */}
          {result && (
            <div className={cn(
              "p-6 rounded-2xl border-2 mb-6 animate-scale-in",
              categoryInfo[result.category].color
            )}>
              <div className="flex items-center gap-4">
                <span className="text-4xl">{categoryInfo[result.category].emoji}</span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold capitalize">{result.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <ArrowRight className="w-4 h-4" />
                    <span className="font-semibold">{result.bin}</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm">💡 {result.tip}</p>
            </div>
          )}

          {/* No Result */}
          {search.length > 2 && !result && (
            <div className="p-6 rounded-2xl bg-muted border border-border text-center mb-6">
              <p className="text-muted-foreground">
                Item not found. Try a different search or ask our Eco AI chatbot!
              </p>
            </div>
          )}

          {/* Suggested Items */}
          <div>
            <p className="text-sm text-muted-foreground mb-3">Quick search:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleSearch(item.name)}
                  className={cn(
                    "px-4 py-2 rounded-full border-2 text-sm font-medium transition-all hover:scale-105",
                    categoryInfo[item.category].color
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
