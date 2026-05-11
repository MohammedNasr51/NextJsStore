import { PRODUCTS } from "@/data/data";
import { Iproduct } from "@/app/types/Iproduct";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProductDetailProps {
  params: Promise<{ id: string }>;
}

export const generateMetadata = async ({ params }: ProductDetailProps) => {
  const { id } = await params;
  const productId = parseInt(id, 10);
  const product: Iproduct | undefined = PRODUCTS.find(
    (p) => p.id === productId,
  );

  return {
    title: product ? `${product.title} - Victory Store` : "Product not found",
    description: product ? product.description : "Product not found",
  };
};

export default async function ProductDetailPage({
  params,
}: ProductDetailProps) {
  const { id } = await params;
  const productId = parseInt(id, 10);

  // Find product by ID
  const product: Iproduct | undefined = PRODUCTS.find(
    (p) => p.id === productId,
  );

  // If product not found, show 404
  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/products" className="btn btn-ghost mb-6">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="flex items-center justify-center bg-base-200 rounded-lg p-8 h-96">
          <Image
            src={product.image}
            alt={product.title}
            width={400}
            height={400}
            className="h-full object-contain"
            priority
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-start">
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-secondary">
              ${product.price}
            </span>
            <div className="flex items-center gap-2 badge badge-lg">
              <span className="text-lg">⭐ {product.rating.rate}</span>
              <span className="text-sm">({product.rating.count} reviews)</span>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm font-semibold text-base-content/70 uppercase mb-2">
              Category
            </p>
            <span className="badge badge-primary capitalize">
              {product.category}
            </span>
          </div>

          <div className="mb-8">
            <p className="text-sm font-semibold text-base-content/70 uppercase mb-2">
              Description
            </p>
            <p className="text-base leading-relaxed text-base-content/80">
              {product.description}
            </p>
          </div>

          <div className="flex gap-4">
            <button className="btn btn-primary flex-1">Add to Cart</button>
            <button className="btn btn-outline flex-1">Add to Wishlist</button>
          </div>

          {/* Additional Info */}
          <div className="divider my-8" />
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold text-base-content/70">Product ID</p>
              <p className="text-base">{product.id}</p>
            </div>
            <div>
              <p className="font-semibold text-base-content/70">In Stock</p>
              <p className="text-base text-success font-semibold">Available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
