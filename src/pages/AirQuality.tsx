import { Layout } from "@/components/layout/Layout";
import { EcoChatbot } from "@/components/chatbot/EcoChatbot";
import { AQIDisplay } from "@/components/air-quality/AQIDisplay";
import { PollutionSources } from "@/components/air-quality/PollutionSources";
import { HealthImpact } from "@/components/air-quality/HealthImpact";
import { ActionSteps } from "@/components/air-quality/ActionSteps";
import { Wind, MapPin } from "lucide-react";

export default function AirQualityPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 to-cyan-50 border-b border-sky-100">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl" />
        </div>
        
        <div className="container relative py-16 md:py-24">
          <div className="flex items-center gap-3 text-sky-600 mb-4">
            <Wind className="w-6 h-6" />
            <span className="text-sm font-medium uppercase tracking-wide">Air Quality Monitor</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Breathe Easy with Local Air Insights
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mb-8">
            Monitor real-time air quality in your neighborhood, understand pollution sources, 
            and get personalized health recommendations.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-sky-200 text-sky-700">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">Your Location: Detecting...</span>
          </div>
        </div>
      </section>

      {/* AQI Display */}
      <AQIDisplay />

      {/* Pollution Sources */}
      <PollutionSources />

      {/* Health Impact */}
      <HealthImpact />

      {/* Action Steps */}
      <ActionSteps />

      <EcoChatbot />
    </Layout>
  );
}
