import { Layout } from "@/components/layout/Layout";
import { EcoChatbot } from "@/components/chatbot/EcoChatbot";
import { EnergyTips } from "@/components/energy-water/EnergyTips";
import { WaterTips } from "@/components/energy-water/WaterTips";
import { SavingsEstimator } from "@/components/energy-water/SavingsEstimator";
import { Zap, Droplets } from "lucide-react";

export default function EnergyWaterPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-yellow-50 to-cyan-50 border-b border-amber-100">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-amber-200/30 blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-cyan-200/30 blur-3xl" />
        </div>
        
        <div className="container relative py-16 md:py-24">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2 text-amber-600">
              <Zap className="w-6 h-6" />
              <span className="text-sm font-medium uppercase tracking-wide">Energy</span>
            </div>
            <span className="text-muted-foreground">+</span>
            <div className="flex items-center gap-2 text-cyan-600">
              <Droplets className="w-6 h-6" />
              <span className="text-sm font-medium uppercase tracking-wide">Water</span>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Save Energy, Conserve Water
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mb-8">
            Simple household changes can reduce your utility bills by up to 30% while 
            helping the environment. Discover practical tips for everyday savings.
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 border border-amber-200 text-amber-700">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">Save up to ₹2,000/month on electricity</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-700">
              <Droplets className="w-4 h-4" />
              <span className="text-sm font-medium">Conserve 100+ liters daily</span>
            </div>
          </div>
        </div>
      </section>

      {/* Energy Tips */}
      <EnergyTips />

      {/* Water Tips */}
      <WaterTips />

      {/* Savings Estimator */}
      <SavingsEstimator />

      <EcoChatbot />
    </Layout>
  );
}
