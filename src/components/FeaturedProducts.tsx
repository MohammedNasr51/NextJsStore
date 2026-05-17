"use client";

import { Iproduct } from "@/app/types/Iproduct";
import { useProductStore } from "@/store/useProductStore";
import { useEffect } from "react";
import Product from "./Product";

export default function FeaturedProducts({
  products,
}: {
  products: Iproduct[];
}) {
  const setFeaturedProducts = useProductStore(
    (state) => state.setFeaturedProducts,
  );

  useEffect(() => {
    setFeaturedProducts(products);
  }, [products, setFeaturedProducts]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <Product key={product.id} {...product} />
      ))}
    </div>
  );
}
