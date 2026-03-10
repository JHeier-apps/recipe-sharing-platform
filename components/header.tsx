import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { AuthButtons } from "./auth-buttons";

export async function Header() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href={user ? "/dashboard" : "/"}
          className="text-xl font-bold tracking-tight text-amber-700 dark:text-amber-400"
        >
          Recipe Share
        </Link>
        <nav className="flex items-center gap-4">
          {user && (
            <>
              <Link
                href="/recipes"
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Browse
              </Link>
              <Link
                href="/recipes/new"
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Add Recipe
              </Link>
              <Link
                href="/profile"
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Profile
              </Link>
            </>
          )}
          <AuthButtons user={user} />
        </nav>
      </div>
    </header>
  );
}
