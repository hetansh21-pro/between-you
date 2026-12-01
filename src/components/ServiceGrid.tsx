import { ServiceCard } from "@/components/ServiceCard";
import type { ServiceCategory } from "@/data/services";

interface ServiceGridProps {
  categories: ServiceCategory[];
}

export function ServiceGrid({ categories }: ServiceGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-7 lg:grid-cols-3">
      {categories.map((category) => (
        <ServiceCard key={category.slug} category={category} />
      ))}
    </div>
  );
}
