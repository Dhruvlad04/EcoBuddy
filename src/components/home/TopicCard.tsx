import { Link } from "react-router-dom";
import { ArrowRight, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopicCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  variant: "air" | "energy" | "water" | "waste";
  stats?: { value: string; label: string };
}

const variantStyles = {
  air: "topic-card-air",
  energy: "topic-card-energy",
  water: "topic-card-water",
  waste: "topic-card-waste",
};

const iconColors = {
  air: "text-sky-600",
  energy: "text-amber-600",
  water: "text-blue-600",
  waste: "text-emerald-600",
};

export function TopicCard({ title, description, icon: Icon, path, variant, stats }: TopicCardProps) {
  return (
    <Link to={path} className="group block">
      <div className={cn("topic-card", variantStyles[variant])}>
        {/* Icon */}
        <div className={cn("w-14 h-14 rounded-2xl bg-white/80 flex items-center justify-center mb-4 shadow-sm", iconColors[variant])}>
          <Icon className="w-7 h-7" />
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Stats (optional) */}
        {stats && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-primary">{stats.value}</span>
            <span className="text-xs text-muted-foreground">{stats.label}</span>
          </div>
        )}

        {/* CTA */}
        <div className="flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
          <span>Learn More</span>
          <ArrowRight className="w-4 h-4" />
        </div>

        {/* Decorative element */}
        <div className="absolute top-4 right-4 w-24 h-24 rounded-full bg-white/20 blur-2xl" />
      </div>
    </Link>
  );
}
