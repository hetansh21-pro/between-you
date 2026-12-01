import {
  Briefcase,
  Building2,
  Laptop,
  Package,
  Palette,
  Users,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

interface ServiceIconProps {
  iconKey: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ iconKey, className = "h-5 w-5" }: ServiceIconProps) {
  switch (iconKey) {
    case "laptop":
      return <Laptop className={className} aria-hidden="true" />;
    case "palette":
      return <Palette className={className} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "package":
      return <Package className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
  }
}
