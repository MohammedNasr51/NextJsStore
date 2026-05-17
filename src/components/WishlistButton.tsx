"use client";

import { addToWishlist } from "@/actions/wishlist";
import { useState, useTransition } from "react";

export default function WishlistButton({ productId }: { productId: number }) {
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(async () => {
      const result = await addToWishlist(productId);
      setMessage(result.message);
    });
  };

  return (
    <div className="space-y-2">
      <button
        className="btn btn-outline w-full"
        onClick={handleClick}
        disabled={isPending}
      >
        {isPending ? "Saving..." : "Add to Wishlist"}
      </button>
      {message && <p className="text-sm text-base-content/70">{message}</p>}
    </div>
  );
}
