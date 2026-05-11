import Product from "@/components/Product";
import { Iproduct } from "@/app/types/Iproduct";
import { PRODUCTS } from "@/data/data";

interface PageProps {
  params: Promise<{ category: string }>;
}

export const generateMetadata = async ({ params }: PageProps) => {
  const { category } = await params;
  const decodedCategory = decodeURIComponent(category);
  return {
    title: `${decodedCategory} - Victory Store`,
    description: `Explore our ${decodedCategory} category and find the best products for you.`,
  };
};


export default async function CategoryPage({ params }: PageProps) {
  // Await the params in Next.js 15+
  const { category } = await params;
  const decodedCategory =
    decodeURIComponent(category);

  // Simulate loading delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Filter products from local data by category
  const products: Iproduct[] = decodedCategory.toLowerCase() === "all"
    ? PRODUCTS
    : PRODUCTS.filter(
        (product) =>
          product.category.toLowerCase() === decodedCategory.toLowerCase(),
      );

  // TODO: Consider switching back to API
  // const response = await fetch(
  //   `https://fakestoreapi.com/products/category/${decodedCategory}`);
  // console.log(response);
  // if (!response.ok) {
  //   console.error(`Failed to fetch products for category: ${decodedCategory}`);
  //   products = [];
  // }
  // const data = await response.json();
  // products = Array.isArray(data) ? data : [];

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-8 capitalize border-b pb-4">
        {decodedCategory}
      </h1>

      {products.length === 0 ? (
        <div className="text-center py-12 text-base-content/70">
          No products found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Product key={product.id} {...product} />
          ))}
        </div>
      )}
    </div>
  );
}
