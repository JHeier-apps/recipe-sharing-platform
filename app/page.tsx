import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { RecipeCard } from "@/components/recipe-card";

export default async function HomePage() {
  const supabase = await createClient();
  const { data: recipes } = await supabase
    .from("recipes")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
          Share your recipes, inspire others
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Discover homemade recipes from our community. Browse, search, and add your own favorites.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/recipes"
            className="rounded-full bg-amber-600 px-6 py-3 font-medium text-white hover:bg-amber-700"
          >
            Browse Recipes
          </Link>
          <Link
            href="/recipes/new"
            className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Add Recipe
          </Link>
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Recent recipes
        </h2>
        {recipes && recipes.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/50 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900/50">
            <p className="text-zinc-600 dark:text-zinc-400">
              No recipes yet. Be the first to share one!
            </p>
            <Link
              href="/recipes/new"
              className="mt-4 inline-block font-medium text-amber-600 hover:underline dark:text-amber-400"
            >
              Add your first recipe
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
