import Link from "next/link";
import type { Recipe } from "@/supabase/types";
import { RECIPE_CATEGORIES } from "@/lib/constants";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const categoryLabel = RECIPE_CATEGORIES.find((c) => c.value === recipe.category)?.label ?? recipe.category;

  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:border-amber-200 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-amber-900/50"
    >
      <div className="aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        {recipe.image_url ? (
          <img
            src={recipe.image_url}
            alt={recipe.title}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-6xl text-zinc-300 dark:text-zinc-600">
            🍽️
          </div>
        )}
      </div>
      <div className="p-4">
        <span className="text-xs font-medium uppercase tracking-wider text-amber-600 dark:text-amber-400">
          {categoryLabel}
        </span>
        <h3 className="mt-1 font-semibold text-zinc-900 group-hover:text-amber-700 dark:text-zinc-50 dark:group-hover:text-amber-400">
          {recipe.title}
        </h3>
        {recipe.description && (
          <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
            {recipe.description}
          </p>
        )}
      </div>
    </Link>
  );
}
