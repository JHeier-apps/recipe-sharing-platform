import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { RecipeCard } from "@/components/recipe-card";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  const { data: myRecipes } = await supabase
    .from("recipes")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(6);

  const { data: recentRecipes } = await supabase
    .from("recipes")
    .select("*")
    .neq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <section className="mb-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Welcome back
            </h1>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">
              {user.email}
            </p>
          </div>
          <Link
            href="/profile"
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Edit profile
          </Link>
        </div>
      </section>

      <section className="mb-12 grid gap-6 sm:grid-cols-2">
        <Link
          href="/recipes"
          className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-amber-200 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-amber-900/50"
        >
          <span className="text-3xl">📖</span>
          <h2 className="mt-3 font-semibold text-zinc-900 dark:text-zinc-50">
            Browse recipes
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Discover recipes from the community
          </p>
        </Link>
        <Link
          href="/recipes/new"
          className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-amber-200 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-amber-900/50"
        >
          <span className="text-3xl">✨</span>
          <h2 className="mt-3 font-semibold text-zinc-900 dark:text-zinc-50">
            Add recipe
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Share your favorite recipe with others
          </p>
        </Link>
      </section>

      {myRecipes && myRecipes.length > 0 && (
        <section className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              My recipes
            </h2>
            <Link
              href="/recipes"
              className="text-sm font-medium text-amber-600 hover:underline dark:text-amber-400"
            >
              View all
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {myRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Recent from community
          </h2>
          <Link
            href="/recipes"
            className="text-sm font-medium text-amber-600 hover:underline dark:text-amber-400"
          >
            View all
          </Link>
        </div>
        {recentRecipes && recentRecipes.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/50 py-12 text-center dark:border-zinc-700 dark:bg-zinc-900/50">
            <p className="text-zinc-600 dark:text-zinc-400">
              No recipes yet. Be the first to share one!
            </p>
            <Link
              href="/recipes/new"
              className="mt-3 inline-block font-medium text-amber-600 hover:underline dark:text-amber-400"
            >
              Add your first recipe
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
