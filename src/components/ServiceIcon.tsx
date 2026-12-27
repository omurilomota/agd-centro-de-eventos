import { Building2, LampFloor, Utensils, Wrench } from "lucide-react";
import type { Service } from "../data/content";

const icons = {
  hall: Building2,
  buffet: Utensils,
  decor: LampFloor,
  infra: Wrench,
};

export function ServiceIcon({ name, className = "h-5 w-5" }: { name: Service["icon"]; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
