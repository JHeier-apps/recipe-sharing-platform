"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { RECIPE_CATEGORIES } from "@/lib/constants";

export function SearchAndFilter({
  defaultSearch,
  defaultCategory,
}: {
  defaultSearch: string;
  defaultCategory: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(defaultSearch);
  const [category, setCategory] = useState(defaultCategory);

  const applyFilters = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (search) params.set("q", search);
    else params.delete("q");
    if (category) params.set("category", category);
    else params.delete("category");
    router.push(`/recipes?${params.toString()}`);
  }, [search, category, router, searchParams]);

  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor="search" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Search
        </label>
        <input
          id="search"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && applyFilters()}
          placeholder="Search recipes..."
          className="w-full rounded-lg border border-zinc-300 px-4 py-2 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
        />
      </div>
      <div className="w-full sm:w-48">
        <label htmlFor="category" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Category
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 px-4 py-2 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
        >
          <option value="">All categories</option>
          {RECIPE_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={applyFilters}
        className="rounded-lg bg-amber-600 px-6 py-2 font-medium text-white hover:bg-amber-700"
      >
        Apply
      </button>
    </div>
  );
}
