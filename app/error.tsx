"use client";

import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="py-20 text-center" role="alert">
      <span className="text-5xl block mb-4" aria-hidden="true">😅</span>
      <h2 className="font-heading text-xl font-bold text-gray-800 mb-2">
        Something went wrong
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Don&apos;t worry, your progress is saved.
      </p>
      <div className="flex gap-3 justify-center">
        <button
          onClick={reset}
          className="px-6 py-3 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-gold-100 hover:bg-gold-200 text-gold-700 font-heading font-bold transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
