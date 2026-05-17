"use server";

import { PRODUCTS } from "@/data/data";
import { revalidatePath } from "next/cache";

export async function addToWishlist(productId: number) {
  const product = PRODUCTS.find((item) => item.id === productId);

  if (!product) {
    return {
      ok: false,
      message: "Product was not found.",
    };
  }

  revalidatePath("/products");

  return {
    ok: true,
    message: `${product.title} was added to your wishlist.`,
  };
}
