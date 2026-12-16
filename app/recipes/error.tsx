"use client";

import { AlertCircle, RotateCcw } from "lucide-react";

export default function RecipesError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border border-stone-200 rounded-xl p-6 text-center space-y-4">
        <div className="w-12 h-12 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6 text-red-700" />
        </div>
        <h2 className="font-display text-xl font-semibold text-stone-900">
          Could not load recipe catalog
        </h2>
        <p className="text-sm text-stone-600">
          Something unexpected happened while loading recipes. Try refreshing this view.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="min-h-[44px] px-5 py-2 rounded-md bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
        >
          <RotateCcw size={15} />
          <span>Try again</span>
        </button>
      </div>
    </div>
  );
}
