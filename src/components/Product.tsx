"use client";

import { Iproduct } from "@/app/types/Iproduct";
import Image from "next/image";
import Link from "next/link";
import AddToCart from "./AddToCart";
import ExpandableText from "./ExpandableText";

export default function Product(product: Iproduct) {
  const { id, title, price, image, rating, description } = product;

  return (
    <div className="card bg-base-100 shadow-xl border border-base-200 hover:shadow-2xl transition-shadow">
      <figure className="px-10 pt-10 h-64 bg-white">
        <Image
          width={200}
          height={200}
          src={image}
          alt={title}
          className="rounded-xl w-full h-full object-contain"
          priority={false}
        />
      </figure>
      <div className="card-body">
        <Link
          href={`/products/${id}`}
          className="card-title text-sm line-clamp-2 hover:text-primary cursor-pointer"
        >
          {title}
        </Link>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-secondary">${price}</p>
          <div className="badge badge-outline">{rating.rate} star</div>
        </div>
        <ExpandableText text={description} maxLength={70} />
        <div className="card-actions grid grid-cols-1 gap-2">
          <AddToCart product={product} />
          <Link href={`/products/${id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
