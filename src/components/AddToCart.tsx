"use client";

import { Iproduct } from "@/app/types/Iproduct";
import { useCartStore } from "@/store/useCartStore";
import { useState } from "react";

export default function AddToCart({ product }: { product: Iproduct }) {
  const addItem = useCartStore((state) => state.addItem);
  const currentQuantity = useCartStore((state) =>
    state.getItemQuantity(product.id),
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
  };

  return (
    <div className="space-y-3">
      <div className="join">
        <button
          className="btn join-item"
          onClick={() => setQuantity((value) => Math.max(1, value - 1))}
          aria-label="Decrease quantity"
        >
          -
        </button>
        <span className="btn join-item no-animation min-w-16">{quantity}</span>
        <button
          className="btn join-item"
          onClick={() => setQuantity((value) => value + 1)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <button className="btn btn-primary w-full" onClick={handleAdd}>
        Add to Cart
      </button>
      {(added || currentQuantity > 0) && (
        <p className="text-sm text-success">
          {currentQuantity + (added && currentQuantity === 0 ? quantity : 0)} in
          cart
        </p>
      )}
    </div>
  );
}
