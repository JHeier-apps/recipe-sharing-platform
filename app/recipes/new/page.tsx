import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { RecipeForm } from "@/components/recipe-form";

export default async function NewRecipePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/recipes/new");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Add a recipe
      </h1>
      <RecipeForm />
    </div>
  );
}
