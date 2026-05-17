"use client";

import { Iproduct } from "@/app/types/Iproduct";
import { create } from "zustand";

interface ProductState {
  featuredProducts: Iproduct[];
  selectedProduct?: Iproduct;
  setFeaturedProducts: (products: Iproduct[]) => void;
  setSelectedProduct: (product?: Iproduct) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  featuredProducts: [],
  selectedProduct: undefined,
  setFeaturedProducts: (featuredProducts) => set({ featuredProducts }),
  setSelectedProduct: (selectedProduct) => set({ selectedProduct }),
}));
