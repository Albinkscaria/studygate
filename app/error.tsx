"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error;
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("App Router error boundary:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="max-w-lg w-full rounded-3xl border border-white/10 bg-slate-900/95 p-8 shadow-2xl">
        <h1 className="text-3xl font-semibold mb-4">Something went wrong</h1>
        <p className="mb-4 text-sm text-slate-300">The site encountered an error while rendering. Please try again.</p>
        <pre className="mb-6 rounded-2xl bg-slate-800/80 p-4 text-xs text-slate-200 overflow-x-auto">{error.message}</pre>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          Reload page
        </button>
      </div>
    </div>
  );
}
