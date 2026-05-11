import Link from "next/link";

export default function Hero() {
  return (
    <div className="hero min-h-[70vh] bg-base-200">
      <div className="hero-content ">
        <div className="max-w-3xl flex items-center gap-12">
          <div>
            <h1 className="text-5xl font-extrabold tracking-tight">
              New Season Arrivals
            </h1>
            <p className="py-6 text-lg text-base-content/80">
              Discover the latest trends in electronics, jewelry, and fashion.
              High-quality products at your fingertips.
            </p>
          </div>

          <Link
            href="/products"
            className="btn btn-primary btn-lg shadow-lg hover:scale-105 transition-transform"
          >
            Shop Products
          </Link>
        </div>
      </div>
    </div>
  );
}
