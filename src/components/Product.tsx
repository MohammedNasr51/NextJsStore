"use client";

import { Iproduct } from "@/app/types/Iproduct";
import Image from "next/image";
import Link from "next/link";

export default function Product({ id, title, price, image, rating }: Iproduct) {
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
          <div className="badge badge-outline">{rating.rate} ⭐</div>
        </div>
        <div className="card-actions justify-end">
          <Link href={`/products/${id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
