"use client";

import * as React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[global error]", error);
  }, [error]);

  return (
    <html lang="en" className="dark h-full">
      <body className="flex min-h-full items-center justify-center bg-[#0f1012] px-4 text-[#d7d9de] font-sans">
        <div className="w-full max-w-md rounded-sm border border-[#2a2c31] bg-[#17181b] p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#e11d2e]">
            ERR // 500
          </p>
          <h1 className="mt-3 text-2xl font-bold text-white">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-[#8a8f98]">
            An unexpected error occurred. Please try again or return to the home page.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-sm bg-[#e11d2e] px-4 py-2 font-mono text-xs font-medium text-white hover:bg-[#c81625] cursor-pointer"
            >
              Try Again
            </button>
            <button
              type="button"
              onClick={() => window.location.assign("/en")}
              className="rounded-sm border border-[#2a2c31] px-4 py-2 font-mono text-xs font-medium text-[#d7d9de] hover:border-[#e11d2e] cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
