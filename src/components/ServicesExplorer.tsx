"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ServiceGrid } from "@/components/ServiceGrid";
import type { ServiceCategory } from "@/data/services";

interface ServicesExplorerProps {
  categories: ServiceCategory[];
}

export function ServicesExplorer({ categories }: ServicesExplorerProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return categories.filter((category) => {
      if (selectedSlug !== "all" && category.slug !== selectedSlug) {
        return false;
      }
      if (!normalizedQuery) return true;

      const inTitle = category.title.toLowerCase().includes(normalizedQuery);
      const inDesc = category.description.toLowerCase().includes(normalizedQuery);
      const inServices = category.services.some((s) =>
        s.toLowerCase().includes(normalizedQuery)
      );

      return inTitle || inDesc || inServices;
    });
  }, [categories, selectedSlug, query]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-xl border border-muted-blue-100 bg-white shadow-[0_12px_34px_-14px_rgba(30,58,95,0.12)] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter service categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedSlug === "all"}
            onClick={() => setSelectedSlug("all")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              selectedSlug === "all"
                ? "bg-muted-blue-700 text-white"
                : "border border-muted-blue-100 bg-white text-ink-900/85 hover:bg-muted-blue-50"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedSlug === cat.slug}
              onClick={() => setSelectedSlug(cat.slug)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedSlug === cat.slug
                  ? "bg-muted-blue-700 text-white"
                  : "border border-muted-blue-100 bg-white text-ink-900/85 hover:bg-muted-blue-50"
              }`}
            >
              {cat.shortTitle}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a service (e.g. SEO, Packaging)..."
            aria-label="Search services"
            className="w-full rounded-lg border border-muted-blue-100 bg-white py-2 pl-9 pr-8 text-sm text-ink-900 placeholder:text-slate-400 focus:border-muted-blue-700 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-ink-900/85"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {filteredCategories.length > 0 ? (
        <ServiceGrid categories={filteredCategories} />
      ) : (
        <div className="rounded-xl border border-muted-blue-100 bg-muted-blue-50 p-10 text-center">
          <p className="text-base font-semibold text-ink-900">
            No matching service categories found.
          </p>
          <p className="mt-1 text-sm text-ink-700">
            Try clearing your filter or tell us your custom requirement directly.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSlug("all");
              setQuery("");
            }}
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-muted-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-muted-blue-600"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
