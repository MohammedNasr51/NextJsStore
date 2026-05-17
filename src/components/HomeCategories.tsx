import Link from "next/link";

export default function HomeCategories({
  categories,
}: {
  categories: string[];
}) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {categories.map((category) => (
        <Link
          key={category}
          href={`/categories/${encodeURIComponent(category)}`}
          className="btn btn-outline capitalize"
        >
          {category}
        </Link>
      ))}
    </div>
  );
}
