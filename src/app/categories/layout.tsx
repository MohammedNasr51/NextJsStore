import React from "react";
import CatSideBar from "@/components/catSideBar";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categories - Victory Store",
  description: "Browse our categories and find the perfect products for you.",
};

export default function CategoriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 md:p-8 min-h-screen">
      <div className="w-full md:w-64 shrink-0">
        <CatSideBar />
      </div>
      <div className="flex-1 bg-base-100 rounded-box">
        {children}
      </div>
    </div>
  );
}
