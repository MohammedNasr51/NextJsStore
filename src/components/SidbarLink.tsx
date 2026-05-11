"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function SidbarLink({ cat }: { cat: string }) {
  const pathname = usePathname();
  const isActive = pathname === `/categories/${encodeURIComponent(cat)}`;
  return (
    <li key={cat}>
      <Link
        href={`/categories/${encodeURIComponent(cat)}`}
        className={`my-1 capitalize hover:bg-primary hover:text-primary-content transition-colors ${isActive ? "bg-primary text-primary-content" : ""}`}
      >
        {cat}
      </Link>
    </li>
  );
}
