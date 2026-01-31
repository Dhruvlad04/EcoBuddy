import { Wind, Zap, Droplets, Trash2 } from "lucide-react";
import { TopicCard } from "./TopicCard";

const topics = [
  {
    title: "Air Quality Monitor",
    description: "Check real-time AQI levels in your area, understand pollution sources, and get personalized health recommendations.",
    icon: Wind,
    path: "/air-quality",
    variant: "air" as const,
    stats: { value: "AQI", label: "Live Updates" },
  },
  {
    title: "Energy Conservation",
    description: "Discover practical tips to reduce your household energy consumption and lower your electricity bills.",
    icon: Zap,
    path: "/energy-water",
    variant: "energy" as const,
    stats: { value: "30%", label: "Avg. Savings" },
  },
  {
    title: "Water Wisdom",
    description: "Learn smart water-saving techniques for your home, garden, and daily routines.",
    icon: Droplets,
    path: "/energy-water",
    variant: "water" as const,
    stats: { value: "100L", label: "Daily Savings" },
  },
  {
    title: "Waste Segregation",
    description: "Master proper waste sorting with our visual guide. Know exactly where each item belongs.",
    icon: Trash2,
    path: "/waste",
    variant: "waste" as const,
    stats: { value: "90%", label: "Recyclable" },
  },
];

export function TopicsSection() {
  return (
    <section id="topics" className="page-section">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">Explore Sustainability Topics</h2>
          <p className="section-subtitle mx-auto">
            Click on any topic to dive deeper and discover actionable steps for a greener lifestyle.
          </p>
        </div>

        {/* Topic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topics.map((topic) => (
            <TopicCard key={topic.title} {...topic} />
          ))}
        </div>
      </div>
    </section>
  );
}
