
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import HomeCategories from "@/components/HomeCategories";
import { PRODUCTS } from "@/data/data";

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);
  const categories = Array.from(
    new Set(PRODUCTS.map((product) => product.category)),
  );

  return (
    <>
      <Hero />
      <main className="container mx-auto space-y-12 px-4 py-12">
        <section>
          <div className="mb-6">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <p className="mt-2 text-base-content/70">
              Quick picks from the current catalog.
            </p>
          </div>
          <FeaturedProducts products={featuredProducts} />
        </section>

        <section>
          <div className="mb-6">
            <h2 className="text-3xl font-bold">Shop Categories</h2>
            <p className="mt-2 text-base-content/70">
              Browse products by department.
            </p>
          </div>
          <HomeCategories categories={categories} />
        </section>
      </main>
    </>
  );
}
