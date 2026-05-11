import SidbarLink from "./SidbarLink";

export default function CatSideBar() {
  // HINT: Fetch categories from https://fakestoreapi.com/products/categories
  // const categories = await fetch('...').then(res => res.json());

  // Placeholder data for styling
  const placeholderCategories = [
    "all",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  return (
    <div className="bg-base-200 p-4 rounded-box shadow-sm h-fit">
      <h2 className="text-xl font-bold mb-4 px-4">Categories</h2>
      <ul className="menu bg-base-200 w-full rounded-box ">
        {placeholderCategories.map((cat) => (
          <SidbarLink key={cat} cat={cat} />
        ))}
      </ul>
    </div>
  );
}
