import { Suspense } from "react";
import Loading from "@/components/loading";
import ProductsList from "@/components/ProductsList";
import Filter from "@/components/Filter";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products - Victory Store",
  description: "All you need is here",
};

export const revalidate = 20;

export default async function ProductsPage({searchParams}: {searchParams: Promise<{ ["max-price"]?: string; sort?: string }>}) {
  const params = await searchParams;

  // TODO: Consider switching back to API
  // const response = await fetch("https://fakestoreapi.com/products");
  // const data = await response.json();
  // products = Array.isArray(data) ? data : [];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2 text-center">All Products</h1>
      <Filter/>

      <Suspense fallback={<Loading />}>
        <ProductsList filter={params["max-price"]} sort={params.sort} />
      </Suspense>
    </div>
  );
}
