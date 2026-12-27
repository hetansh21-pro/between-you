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
      {/* Sharp Full-Width Filter & Search Bar */}
      <div className="flex flex-col gap-4 border border-ink-900/12 bg-[#CBD3DF] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
          role="tablist"
          aria-label="Filter service categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSlug === "all"}
            onClick={() => setSelectedSlug("all")}
            className={`col-span-2 flex items-center justify-center px-3 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-colors sm:col-span-1 sm:px-4 sm:py-2 sm:text-[11px] ${
              selectedSlug === "all"
                ? "bg-navy-950 text-white"
                : "border border-ink-900/15 bg-[#E1E7EF] text-ink-700 hover:border-navy-950 hover:text-navy-950"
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
              className={`flex min-w-0 items-center justify-center gap-1 px-2.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.07em] transition-colors sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.1em] ${
                selectedSlug === cat.slug
                  ? "bg-navy-950 text-white"
                  : "border border-ink-900/15 bg-[#E1E7EF] text-ink-700 hover:border-navy-950 hover:text-navy-950"
              }`}
            >
              <span className="truncate">{cat.shortTitle}</span>
              {cat.comingSoon && (
                <span
                  className={`shrink-0 px-1 py-0.5 text-[8px] font-bold sm:ml-0.5 sm:px-1.5 sm:text-[9px] ${
                    selectedSlug === cat.slug
                      ? "bg-[#E1E7EF]/20 text-white"
                      : "bg-muted-blue-100 text-navy-900"
                  }`}
                >
                  Soon
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a service..."
            aria-label="Search services"
            className="w-full border border-ink-900/15 bg-[#E1E7EF] py-2.5 pl-9 pr-8 text-sm text-ink-900 placeholder:text-slate-400 focus:border-navy-950 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {filteredCategories.length > 0 ? (
        <ServiceGrid categories={filteredCategories} />
      ) : (
        <div className="border border-ink-900/12 bg-[#E1E7EF] p-12 text-center">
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
            className="mt-5 inline-flex items-center justify-center bg-navy-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-navy-900"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
