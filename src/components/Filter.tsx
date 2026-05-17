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

const sortOptions = [
  { label: "Featured", value: "" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating", value: "rating-desc" },
];

export default function Filter() {
  const searchparams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchparams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const currentFilter = searchparams.get("max-price") || "";
  const currentSort = searchparams.get("sort") || "";

  return (
    <div className="mt-2 mb-8">
      <h2 className="text-lg font-bold mb-4">Filter by Price</h2>
      <ul className="menu bg-base-200 w-full rounded-box flex flex-row justify-around">
        {filters.map((filter) => (
          <li key={filter.value}>
            <button
              onClick={() => updateParams("max-price", filter.value)}
              className={
                currentFilter === filter.value
                  ? "bg-primary text-primary-content"
                  : ""
              }
            >
              {filter.label}
            </button>
          </li>
        ))}
      </ul>
      <label className="form-control w-full max-w-xs mt-4">
        <span className="label-text mb-2 font-semibold">Sort products</span>
        <select
          className="select select-bordered"
          value={currentSort}
          onChange={(event) => updateParams("sort", event.target.value)}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
