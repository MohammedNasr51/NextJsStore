"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const includesPath = href !== "/" && pathname.includes(href.slice(1));
  return (
    <li>
      <Link href={href} className={`hover:text-primary transition-colors ${pathname === href || includesPath ? 'text-primary' : ''}`}>
        {children}
      </Link>
    </li>
  );
}
