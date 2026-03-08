import { Suspense } from "react";
import { createClient } from "@/utils/supabase/server";
import { RecipeGrid } from "@/components/recipe-grid";
import { SearchAndFilter } from "@/components/search-and-filter";

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const search = params.q ?? "";
  const category = params.category ?? "";

  const supabase = await createClient();
  let query = supabase.from("recipes").select("*").order("created_at", { ascending: false });

  if (search) {
    query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
  }
  if (category) {
    query = query.eq("category", category);
  }

  const { data: recipes } = await query;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Browse recipes
        </h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Search and filter through our collection of community recipes
        </p>
      </div>
      <Suspense fallback={<div className="mb-8 h-24 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />}>
        <SearchAndFilter defaultSearch={search} defaultCategory={category} />
      </Suspense>
      <RecipeGrid recipes={recipes ?? []} />
    </div>
  );
}
