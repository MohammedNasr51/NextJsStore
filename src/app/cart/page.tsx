import CartView from "@/components/CartView";
import Link from "next/link";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cart - Victory Store",
  description: "Review your selected items and proceed to checkout.",
};

export default function CartPage() {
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

      <CartView />
    </div>
  );
}
