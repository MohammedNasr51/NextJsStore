import { PRODUCTS } from "@/data/data";
import { Iproduct } from "@/app/types/Iproduct";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface CartProductPageProps {
  params: Promise<{ id: string }>;
}

export const generateMetadata = async ({ params }: CartProductPageProps) => {
  const { id } = await params;
  const productId = parseInt(id, 10);
  const product: Iproduct | undefined = PRODUCTS.find(
    (p) => p.id === productId,
  );

  return {
    title: product ? `Cart item: ${product.title}` : "Cart item not found",
    description: product ? product.description : "Cart item not found",
  };
};

export default async function CartProductPage({ params }: CartProductPageProps) {
  const { id } = await params;
  const productId = parseInt(id, 10);

  const product: Iproduct | undefined = PRODUCTS.find(
    (p) => p.id === productId,
  );

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/cart" className="btn btn-ghost">
          ← Back to Cart
        </Link>
        <h1 className="text-3xl font-bold">Cart item detail</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-base-200 bg-base-100 p-6 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="w-full md:w-1/2 bg-base-200 rounded-3xl p-6">
              <Image
                src={product.image}
                alt={product.title}
                width={450}
                height={450}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.2em] text-base-content/70">
                Cart Product
              </p>
              <h2 className="text-3xl font-bold">{product.title}</h2>
              <p className="text-sm text-base-content/70 capitalize">
                Category: {product.category}
              </p>
              <p className="text-lg font-semibold text-secondary">
                ${product.price}
              </p>
              <p className="text-base leading-relaxed text-base-content/80">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-base-200 bg-base-100 p-6 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-base-content/70">Quantity</span>
              <span className="font-semibold">1</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-base-content/70">Subtotal</span>
              <span className="font-semibold">${product.price.toFixed(2)}</span>
            </div>
            <div className="divider" />
            <button className="btn btn-primary btn-block">Update Cart</button>
            <button className="btn btn-outline btn-block">Remove from Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
