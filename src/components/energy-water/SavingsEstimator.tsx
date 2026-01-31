import { useState } from "react";
import { Calculator, Zap, Droplets, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

export function SavingsEstimator() {
  const [electricityBill, setElectricityBill] = useState([3000]);
  const [waterBill, setWaterBill] = useState([500]);
  const [adoptedTips, setAdoptedTips] = useState(5);

  // Calculate potential savings
  const electricitySavings = Math.round(electricityBill[0] * (adoptedTips * 0.04));
  const waterSavings = Math.round(waterBill[0] * (adoptedTips * 0.05));
  const totalSavings = electricitySavings + waterSavings;
  const yearlySavings = totalSavings * 12;

  return (
    <section className="page-section">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Calculator className="w-4 h-4" />
              <span>Savings Calculator</span>
            </div>
            <h2 className="section-title">Estimate Your Savings</h2>
            <p className="section-subtitle mx-auto">
              See how much you could save by adopting energy and water conservation tips.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-8 p-6 rounded-2xl bg-card border border-border">
              {/* Electricity Bill */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" />
                    <span className="font-medium text-foreground">Monthly Electricity Bill</span>
                  </div>
                  <span className="font-bold text-primary">₹{electricityBill[0]}</span>
                </div>
                <Slider
                  value={electricityBill}
                  onValueChange={setElectricityBill}
                  max={10000}
                  min={500}
                  step={100}
                  className="w-full"
                />
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>₹500</span>
                  <span>₹10,000</span>
                </div>
              </div>

              {/* Water Bill */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-cyan-500" />
                    <span className="font-medium text-foreground">Monthly Water Bill</span>
                  </div>
                  <span className="font-bold text-primary">₹{waterBill[0]}</span>
                </div>
                <Slider
                  value={waterBill}
                  onValueChange={setWaterBill}
                  max={2000}
                  min={100}
                  step={50}
                  className="w-full"
                />
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>₹100</span>
                  <span>₹2,000</span>
                </div>
              </div>

              {/* Tips Adopted */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-medium text-foreground">Tips You'll Adopt</span>
                  <span className="font-bold text-primary">{adoptedTips} tips</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {[3, 5, 8, 10, 12].map((num) => (
                    <Button
                      key={num}
                      variant={adoptedTips === num ? "default" : "outline"}
                      size="sm"
                      onClick={() => setAdoptedTips(num)}
                      className={cn(
                        adoptedTips === num && "bg-primary"
                      )}
                    >
                      {num}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {/* Monthly Savings */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingDown className="w-6 h-6 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Potential Monthly Savings</h3>
                </div>
                
                <div className="text-5xl font-bold text-primary mb-4">
                  ₹{totalSavings.toLocaleString()}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/60">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      <span className="text-sm text-muted-foreground">Electricity</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">₹{electricitySavings}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/60">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="w-4 h-4 text-cyan-500" />
                      <span className="text-sm text-muted-foreground">Water</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">₹{waterSavings}</p>
                  </div>
                </div>
              </div>

              {/* Yearly Projection */}
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h4 className="font-semibold text-foreground mb-4">Yearly Projection</h4>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-primary">₹{yearlySavings.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">saved per year</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-emerald-600">
                      {Math.round((totalSavings / (electricityBill[0] + waterBill[0])) * 100)}%
                    </p>
                    <p className="text-sm text-muted-foreground">reduction</p>
                  </div>
                </div>
              </div>

              {/* Environmental Impact */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-sm text-emerald-800">
                  🌱 By saving {Math.round(electricitySavings / 8)} kWh/month, you're preventing approximately{" "}
                  <strong>{Math.round(electricitySavings / 8 * 0.85)} kg of CO₂</strong> emissions monthly!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
