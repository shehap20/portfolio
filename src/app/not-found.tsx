import Link from "next/link";

export default function RootNotFoundPage() {
  return (
    <html lang="en" className="dark h-full">
      <body className="flex min-h-full items-center justify-center bg-bg-primary px-4 text-text-body">
        <div className="w-full max-w-md rounded-sm border border-border-subtle bg-bg-surface p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            ERR // 404
          </p>
          <h1 className="mt-3 text-2xl font-bold text-text-heading">
            Page Not Found
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            The requested route does not exist or has been moved.
          </p>
          <Link
            href="/en"
            className="mt-6 inline-flex items-center justify-center rounded-sm bg-accent px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Back to Home
          </Link>
        </div>
      </body>
    </html>
  );
}
