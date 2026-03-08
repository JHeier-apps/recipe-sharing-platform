import Link from "next/link";

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-xl font-semibold text-amber-700 dark:text-amber-400">
        Authentication Error
      </h1>
      <p className="text-center text-zinc-600 dark:text-zinc-400">
        {message || "Something went wrong. Please try again."}
      </p>
      <Link
        href="/login"
        className="rounded-full bg-amber-600 px-6 py-2 text-sm font-medium text-white hover:bg-amber-700"
      >
        Back to Login
      </Link>
    </div>
  );
}
