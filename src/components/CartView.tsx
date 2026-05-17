"use client";

import { useCartStore } from "@/store/useCartStore";
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";

const shipping = 8;

export default function CartView() {
  const hydrated = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const decreaseItem = useCartStore((state) => state.decreaseItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = useCartStore((state) => state.getSubtotal());

  if (!hydrated) {
    return <div className="skeleton h-64 w-full" />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-box border border-base-200 bg-base-100 p-12 text-center shadow-sm">
        <p className="text-lg font-semibold">Your cart is empty</p>
        <p className="text-base-content/70 mt-2">
          Add products to your cart from the product listings.
        </p>
      </div>
    );
  }

  return (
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
                    href={`/products/${product.id}`}
                    className="text-lg font-semibold hover:text-primary"
                  >
                    {product.title}
                  </Link>
                  <p className="text-sm text-base-content/70 mt-1 capitalize">
                    {product.category}
                  </p>
                  <button
                    className="btn btn-link btn-xs px-0 text-error"
                    onClick={() => removeItem(product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="space-y-3 md:text-right">
                <p className="text-lg font-bold text-secondary">
                  ${(product.price * quantity).toFixed(2)}
                </p>
                <div className="join">
                  <button
                    className="btn btn-sm join-item"
                    onClick={() => decreaseItem(product.id)}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="btn btn-sm join-item no-animation min-w-14">
                    {quantity}
                  </span>
                  <button
                    className="btn btn-sm join-item"
                    onClick={() => addItem(product, 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-box border border-base-200 bg-base-100 p-6 shadow-sm h-fit">
        <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-base-content/70">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-base-content/70">
            <span>Estimated Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-base-content/90 font-semibold text-lg">
            <span>Total</span>
            <span>${(subtotal + shipping).toFixed(2)}</span>
          </div>
        </div>

        <button className="btn btn-primary btn-block mt-8">Checkout</button>
        <button className="btn btn-outline btn-block mt-3" onClick={clearCart}>
          Clear Cart
        </button>
      </div>
    </div>
  );
}
