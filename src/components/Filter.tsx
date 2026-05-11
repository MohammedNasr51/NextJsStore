"use client";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

const filters = [
  { label: "All", value: "" },
  { label: "Under $10", value: "10" },
  { label: "Under $20", value: "20" },
  { label: "Under $50", value: "50" },
  { label: "Under $100", value: "100" },
  { label: "Under $500", value: "500" },
];
export default function Filter() {
  const searchparams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const handleFilter = (filter: string) => {
    const params = new URLSearchParams(searchparams.toString());
    params.set("max-price", filter);
    router.push(`${pathname}?${params.toString()}`);
    };
    const currentFilter = searchparams.get("max-price") || "";
  return (
    <div className="mt-2 mb-8">
      <h2 className="text-lg font-bold mb-4">Filter by Price</h2>
      <ul className="menu bg-base-200 w-full rounded-box flex flex-row justify-around">
        {filters.map((filter) => (
          <li key={filter.value}>
            <button onClick={() => handleFilter(filter.value)} className={currentFilter === filter.value ? "bg-primary text-primary-content" : ""}>
              {filter.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
