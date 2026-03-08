"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { RECIPE_CATEGORIES } from "@/lib/constants";
import type { Recipe, RecipeCategory } from "@/supabase/types";

interface RecipeFormProps {
  recipe?: Recipe;
}

export function RecipeForm({ recipe }: RecipeFormProps) {
  const router = useRouter();
  const isEdit = !!recipe;
  const [title, setTitle] = useState(recipe?.title ?? "");
  const [description, setDescription] = useState(recipe?.description ?? "");
  const [category, setCategory] = useState<RecipeCategory>(recipe?.category ?? "other");
  const [ingredients, setIngredients] = useState<string[]>(
    recipe?.ingredients?.length ? recipe.ingredients : [""]
  );
  const [steps, setSteps] = useState<string[]>(
    recipe?.steps?.length ? recipe.steps : [""]
  );
  const [imageUrl, setImageUrl] = useState(recipe?.image_url ?? "");

  useEffect(() => {
    if (recipe) {
      setTitle(recipe.title);
      setDescription(recipe.description ?? "");
      setCategory(recipe.category);
      setIngredients(recipe.ingredients?.length ? recipe.ingredients : [""]);
      setSteps(recipe.steps?.length ? recipe.steps : [""]);
      setImageUrl(recipe.image_url ?? "");
    }
  }, [recipe]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function addIngredient() {
    setIngredients((prev) => [...prev, ""]);
  }
  function removeIngredient(i: number) {
    setIngredients((prev) => prev.filter((_, idx) => idx !== i));
  }
  function updateIngredient(i: number, value: string) {
    setIngredients((prev) => {
      const next = [...prev];
      next[i] = value;
      return next;
    });
  }

  function addStep() {
    setSteps((prev) => [...prev, ""]);
  }
  function removeStep(i: number) {
    setSteps((prev) => prev.filter((_, idx) => idx !== i));
  }
  function updateStep(i: number, value: string) {
    setSteps((prev) => {
      const next = [...prev];
      next[i] = value;
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const cleanIngredients = ingredients.filter((i) => i.trim());
    const cleanSteps = steps.filter((s) => s.trim());

    if (!title.trim()) {
      setError("Title is required");
      setLoading(false);
      return;
    }
    if (cleanIngredients.length === 0) {
      setError("Add at least one ingredient");
      setLoading(false);
      return;
    }
    if (cleanSteps.length === 0) {
      setError("Add at least one step");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be logged in to add a recipe");
      setLoading(false);
      return;
    }

    if (isEdit && recipe) {
      const { error } = await supabase
        .from("recipes")
        .update({
          title: title.trim(),
          description: description.trim() || null,
          category,
          ingredients: cleanIngredients,
          steps: cleanSteps,
          image_url: imageUrl.trim() || null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", recipe.id)
        .eq("user_id", user.id);

      setLoading(false);
      if (error) {
        setError(error.message);
        return;
      }
      router.push(`/recipes/${recipe.id}`);
      router.refresh();
      return;
    }

    const { error } = await supabase.from("recipes").insert({
      title: title.trim(),
      description: description.trim() || null,
      category,
      ingredients: cleanIngredients,
      steps: cleanSteps,
      image_url: imageUrl.trim() || null,
      user_id: user.id,
    });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/recipes");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Title *
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full rounded-lg border border-zinc-300 px-4 py-2 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          placeholder="e.g. Chocolate Chip Cookies"
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-zinc-300 px-4 py-2 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          placeholder="Brief description of the recipe..."
        />
      </div>

      <div>
        <label htmlFor="category" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Category
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as RecipeCategory)}
          className="w-full rounded-lg border border-zinc-300 px-4 py-2 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
        >
          {RECIPE_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="imageUrl" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Image URL (optional)
        </label>
        <input
          id="imageUrl"
          type="url"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 px-4 py-2 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
          placeholder="https://..."
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Ingredients *
          </label>
          <button
            type="button"
            onClick={addIngredient}
            className="text-sm text-amber-600 hover:underline dark:text-amber-400"
          >
            + Add
          </button>
        </div>
        <div className="space-y-2">
          {ingredients.map((ing, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={ing}
                onChange={(e) => updateIngredient(i, e.target.value)}
                className="flex-1 rounded-lg border border-zinc-300 px-4 py-2 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                placeholder="e.g. 2 cups flour"
              />
              <button
                type="button"
                onClick={() => removeIngredient(i)}
                disabled={ingredients.length <= 1}
                className="rounded-lg px-3 text-zinc-500 hover:bg-zinc-100 hover:text-red-600 disabled:opacity-50 dark:hover:bg-zinc-800"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Steps *
          </label>
          <button
            type="button"
            onClick={addStep}
            className="text-sm text-amber-600 hover:underline dark:text-amber-400"
          >
            + Add
          </button>
        </div>
        <div className="space-y-2">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-2">
              <span className="flex h-10 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-sm font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                {i + 1}
              </span>
              <textarea
                value={step}
                onChange={(e) => updateStep(i, e.target.value)}
                rows={2}
                className="flex-1 rounded-lg border border-zinc-300 px-4 py-2 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
                placeholder="Describe this step..."
              />
              <button
                type="button"
                onClick={() => removeStep(i)}
                disabled={steps.length <= 1}
                className="rounded-lg px-3 text-zinc-500 hover:bg-zinc-100 hover:text-red-600 disabled:opacity-50 dark:hover:bg-zinc-800"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-amber-600 py-3 font-medium text-white hover:bg-amber-700 disabled:opacity-50"
      >
        {loading ? (isEdit ? "Saving..." : "Publishing...") : (isEdit ? "Save changes" : "Publish recipe")}
      </button>
    </form>
  );
}
