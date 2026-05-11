import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-base-200 px-4 py-12">
      <div className="w-full max-w-2xl rounded-3xl border border-base-200 bg-base-100 p-10 text-center shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary mb-3">
          404 — Page not found
        </p>
        <h1 className="text-5xl font-bold mb-4">Oops! Nothing here.</h1>
        <p className="text-base-content/70 mb-8 leading-relaxed">
          The page you are looking for does not exist, or it may have been moved.
          Try returning to the homepage or check the URL again.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/" className="btn btn-primary">
            Go home
          </Link>
          <Link href="/products" className="btn btn-outline">
            Browse products
          </Link>
        </div>
      </div>
    </div>
  );
}
