"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white dark:bg-black">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
            Something went wrong!
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            {error.message || "A critical error occurred"}
          </p>
          <button
            onClick={() => reset()}
            className="rounded-full bg-zinc-900 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
