import Link from "next/link";
import NavLink from "./NavLink";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/cart", label: "Cart" },
];
export default function Navbar() {
  // HINT: Use usePathname from 'next/navigation' to determine the active link
  // and apply the "active" or "text-primary" class to the corresponding Link.
  // const pathname = usePathname();

  return (
    <div className="navbar bg-base-100 shadow-md px-4 md:px-8 sticky top-0 z-50">
      <div className="flex-1">
        <Link
          href="/"
          className="btn btn-ghost text-2xl font-bold tracking-tight"
        >
          <span className="text-primary">Vectory</span>Store
        </Link>
      </div>
      <div className="flex-none hidden md:flex">
        <ul className="menu menu-horizontal px-1 gap-2 text-base font-medium">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </ul>
      </div>
      <div className="flex-none md:hidden dropdown dropdown-end">
        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h7"
            />
          </svg>
        </div>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow bg-base-100 rounded-box w-52"
        >
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </ul>
      </div>
    </div>
  );
}
