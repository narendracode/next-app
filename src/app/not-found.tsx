import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
        404
      </h2>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        Page not found
      </p>
      <p className="max-w-md text-center text-sm text-zinc-500 dark:text-zinc-500">
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>
      <Link
        href="/"
        className="mt-4 rounded-full bg-zinc-900 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Go back home
      </Link>
    </div>
  );
}
