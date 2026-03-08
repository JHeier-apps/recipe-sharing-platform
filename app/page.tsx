import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

const MEAL_IMAGES = [
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80", // salad bowl
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80", // pizza
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", // various dishes
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80", // breakfast
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80", // pancakes
  "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80", // steak
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80", // soup bowl
  "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80", // pasta
] as const;

function getRandomMealImage() {
  return MEAL_IMAGES[Math.floor(Math.random() * MEAL_IMAGES.length)];
}

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-4xl flex-col justify-center gap-10 px-4 py-16 sm:flex-row sm:items-center sm:px-6">
      <div className="flex-1">
        <img
          src={getRandomMealImage()}
          alt="Fresh homemade meal"
          className="rounded-2xl object-cover shadow-lg"
        />
      </div>
      <section className="flex-1 rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Recipe Share
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          Join our community to discover and share your favorite recipes.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/signup"
            className="rounded-full bg-amber-600 px-6 py-3 font-medium text-white hover:bg-amber-700"
          >
            Start creating
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Sign in
          </Link>
        </div>
        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-amber-600 hover:underline dark:text-amber-400">
            Sign in
          </Link>
        </p>
      </section>
    </div>
  );
}
