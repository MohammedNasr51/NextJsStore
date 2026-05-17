import { PRODUCTS } from "@/data/data";
import Product from "./Product";
import { Iproduct } from "@/app/types/Iproduct";

export default async function ProductsList({
  filter,
  sort,
}: {
  filter?: string;
  sort?: string;
}) {
  // Simulate loading delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    let filteredProducts: Iproduct[] = PRODUCTS;
    if (filter) {
        const decodedFilter = decodeURIComponent(filter);
        filteredProducts = PRODUCTS.filter(
            (product) => product.price <= parseFloat(decodedFilter)
        );
    }

    filteredProducts = [...filteredProducts].sort((a, b) => {
      if (sort === "price-asc") {
        return a.price - b.price;
      }

      if (sort === "price-desc") {
        return b.price - a.price;
      }

      if (sort === "rating-desc") {
        return b.rating.rate - a.rating.rate;
      }

      return a.id - b.id;
    });

      // Use filtered products
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
        <Product key={product.id} {...product} />
      ))}
    </div>
  );
}
