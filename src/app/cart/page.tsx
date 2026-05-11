import { PRODUCTS } from "@/data/data";
import { Iproduct } from "@/app/types/Iproduct";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

interface CartItem {
  id: number;
  quantity: number;
}
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cart - Victory Store",
  description: "Review your selected items and proceed to checkout.",
};
const cartItems: CartItem[] = [
  { id: 5, quantity: 1 },
  { id: 9, quantity: 2 },
  { id: 15, quantity: 1 },
];

export default async function CartPage() {
  // Simulate loading to show dynamic rendering
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const items = cartItems
    .map((item) => {
      const product = PRODUCTS.find((product) => product.id === item.id);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter(Boolean) as { product: Iproduct; quantity: number }[];

  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold">Your Cart</h1>
          <p className="text-base-content/70 mt-2">
            Review your selected items and proceed to checkout.
          </p>
        </div>
        <Link href="/products" className="btn btn-outline btn-sm">
          Continue Shopping
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-base-200 bg-base-100 p-12 text-center shadow-sm">
          <p className="text-lg font-semibold">Your cart is empty</p>
          <p className="text-base-content/70 mt-2">
            Add products to your cart from the product listings.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="card bg-base-100 border border-base-200 shadow-sm"
              >
                <div className="card-body gap-4 md:flex md:items-center md:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-24 bg-base-200 rounded-xl p-2">
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={90}
                        height={90}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <Link
                        href={`/cart/${product.id}`}
                        className="text-lg font-semibold hover:text-primary"
                      >
                        {product.title}
                      </Link>
                      <p className="text-sm text-base-content/70 mt-1 capitalize">
                        {product.category}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-right">
                    <p className="text-lg font-bold text-secondary">
                      ${(product.price * quantity).toFixed(2)}
                    </p>
                    <p className="text-sm text-base-content/70">
                      Qty: {quantity}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-base-200 bg-base-100 p-6 shadow-sm h-fit">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-base-content/70">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-base-content/70">
                <span>Estimated Shipping</span>
                <span>$8.00</span>
              </div>
              <div className="flex items-center justify-between text-base-content/90 font-semibold text-lg">
                <span>Total</span>
                <span>${(subtotal + 8).toFixed(2)}</span>
              </div>
            </div>

            <button className="btn btn-primary btn-block mt-8">Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
