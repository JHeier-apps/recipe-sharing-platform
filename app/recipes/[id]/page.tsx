import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { RECIPE_CATEGORIES } from "@/lib/constants";

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: recipe, error } = await supabase
    .from("recipes")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !recipe) notFound();

  const isOwner = user?.id === recipe.user_id;
  const categoryLabel =
    RECIPE_CATEGORIES.find((c) => c.value === recipe.category)?.label ?? recipe.category;

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/recipes"
          className="inline-flex items-center gap-1 text-sm text-zinc-600 hover:text-amber-600 dark:text-zinc-400 dark:hover:text-amber-400"
        >
          ← Back to recipes
        </Link>
        {isOwner && (
          <Link
            href={`/recipes/${id}/edit`}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Edit recipe
          </Link>
        )}
      </div>
      <header className="mb-8">
        <span className="text-sm font-medium uppercase tracking-wider text-amber-600 dark:text-amber-400">
          {categoryLabel}
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {recipe.title}
        </h1>
        {recipe.description && (
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            {recipe.description}
          </p>
        )}
      </header>

      <div className="mb-10 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
        {recipe.image_url ? (
          <img
            src={recipe.image_url}
            alt={recipe.title}
            className="aspect-video w-full object-cover"
          />
        ) : (
          <div className="flex aspect-video w-full items-center justify-center text-9xl text-zinc-300 dark:text-zinc-600">
            🍽️
          </div>
        )}
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Ingredients
          </h2>
          <ul className="space-y-2">
            {(recipe.ingredients ?? []).map((ingredient: string, i: number) => (
              <li
                key={i}
                className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{ingredient}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Instructions
          </h2>
          <ol className="space-y-4">
            {(recipe.steps ?? []).map((step: string, i: number) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
                  {i + 1}
                </span>
                <p className="text-zinc-700 dark:text-zinc-300">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
