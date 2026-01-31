import { useState } from "react";
import { MapPin, RefreshCw, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AQIData {
  value: number;
  category: string;
  color: string;
  textColor: string;
  description: string;
  recommendation: string;
}

const getAQIData = (value: number): AQIData => {
  if (value <= 50) {
    return {
      value,
      category: "Good",
      color: "bg-emerald-500",
      textColor: "text-emerald-700",
      description: "Air quality is satisfactory, and air pollution poses little or no risk.",
      recommendation: "Perfect day for outdoor activities! Enjoy the fresh air.",
    };
  } else if (value <= 100) {
    return {
      value,
      category: "Moderate",
      color: "bg-yellow-500",
      textColor: "text-yellow-700",
      description: "Air quality is acceptable. Some pollutants may be a concern for sensitive individuals.",
      recommendation: "Unusually sensitive people should consider reducing prolonged outdoor exertion.",
    };
  } else if (value <= 150) {
    return {
      value,
      category: "Unhealthy for Sensitive Groups",
      color: "bg-orange-500",
      textColor: "text-orange-700",
      description: "Members of sensitive groups may experience health effects.",
      recommendation: "Children, elderly, and those with respiratory issues should limit outdoor activities.",
    };
  } else if (value <= 200) {
    return {
      value,
      category: "Unhealthy",
      color: "bg-red-500",
      textColor: "text-red-700",
      description: "Everyone may begin to experience health effects.",
      recommendation: "Everyone should reduce prolonged outdoor exertion. Wear masks if going outside.",
    };
  } else if (value <= 300) {
    return {
      value,
      category: "Very Unhealthy",
      color: "bg-purple-600",
      textColor: "text-purple-700",
      description: "Health alert: everyone may experience more serious health effects.",
      recommendation: "Avoid outdoor activities. Keep windows closed. Use air purifiers indoors.",
    };
  } else {
    return {
      value,
      category: "Hazardous",
      color: "bg-rose-900",
      textColor: "text-rose-900",
      description: "Health warning of emergency conditions. The entire population is likely to be affected.",
      recommendation: "Stay indoors. Seal windows and doors. Use N95 masks if you must go outside.",
    };
  }
};

export function AQIDisplay() {
  const [aqi, setAqi] = useState(78);
  const [location, setLocation] = useState("Detecting location...");
  const [isLoading, setIsLoading] = useState(false);

  const aqiData = getAQIData(aqi);

  const refreshData = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const newAqi = Math.floor(Math.random() * 150) + 30;
      setAqi(newAqi);
      setLocation("Mumbai, Maharashtra");
      setIsLoading(false);
    }, 1500);
  };

  // Initialize location on mount
  useState(() => {
    setTimeout(() => {
      setLocation("Mumbai, Maharashtra");
    }, 1000);
  });

  return (
    <section className="page-section bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* AQI Gauge */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Background circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 shadow-inner" />
              
              {/* Color ring */}
              <div 
                className={cn(
                  "absolute inset-4 rounded-full transition-colors duration-500",
                  aqiData.color + "/20"
                )}
              />
              
              {/* Inner content */}
              <div className="absolute inset-8 rounded-full bg-white shadow-lg flex flex-col items-center justify-center">
                <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">Current AQI</p>
                <p className={cn("text-7xl font-bold transition-colors duration-500", aqiData.textColor)}>
                  {aqiData.value}
                </p>
                <div className={cn(
                  "mt-4 px-4 py-2 rounded-full text-sm font-semibold text-white",
                  aqiData.color
                )}>
                  {aqiData.category}
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2">
                <div className={cn("w-3 h-3 rounded-full", aqiData.color)} />
              </div>
            </div>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            {/* Location */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Your Location</p>
                  <p className="font-semibold text-foreground">{location}</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={refreshData}
                disabled={isLoading}
              >
                <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
                Refresh
              </Button>
            </div>

            {/* Description Card */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <div className="flex items-start gap-3 mb-4">
                <Info className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">What This Means</h3>
                  <p className="text-muted-foreground">{aqiData.description}</p>
                </div>
              </div>
            </div>

            {/* Recommendation Card */}
            <div className={cn(
              "p-6 rounded-2xl border-2",
              aqiData.color === "bg-emerald-500" && "bg-emerald-50 border-emerald-200",
              aqiData.color === "bg-yellow-500" && "bg-yellow-50 border-yellow-200",
              aqiData.color === "bg-orange-500" && "bg-orange-50 border-orange-200",
              aqiData.color === "bg-red-500" && "bg-red-50 border-red-200",
              aqiData.color === "bg-purple-600" && "bg-purple-50 border-purple-200",
              aqiData.color === "bg-rose-900" && "bg-rose-50 border-rose-200",
            )}>
              <h3 className="font-semibold text-foreground mb-2">💡 Recommendation</h3>
              <p className={aqiData.textColor}>{aqiData.recommendation}</p>
            </div>

            {/* Last Updated */}
            <p className="text-sm text-muted-foreground text-center">
              Last updated: {new Date().toLocaleTimeString()}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
