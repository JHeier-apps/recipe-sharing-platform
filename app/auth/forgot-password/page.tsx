import Link from "next/link";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="mb-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Reset password
        </h1>
        <p className="mb-6 text-zinc-600 dark:text-zinc-400">
          Enter your email and we&apos;ll send you a link to reset your password
        </p>
        <ForgotPasswordForm />
        <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
          <Link href="/login" className="font-medium text-amber-600 hover:underline dark:text-amber-400">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
