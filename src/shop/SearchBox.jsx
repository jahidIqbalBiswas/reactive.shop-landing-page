import { useContext, useState } from "react";
import { ProductContext } from "../contexts/";
export default function SearchBox() {
  const { products, setProducts } = useContext(ProductContext);
  const [allProducts] = useState(products);
  function handleSearch(e) {
    const query = e.target.value;

    if (
      query === "" ||
      !products.find((product) =>
        product.title.toLowerCase().includes(query.toLowerCase())
      )
    ) {
      setProducts(allProducts);
    } else {
      const filtered = products.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase())
      );
      setProducts(filtered);
    }
  }
  return (
    <>
      <input
        type="text"
        placeholder="Search for products..."
        className="w-full bg-gray-100 rounded-full py-2 px-4 text-sm"
        onChange={handleSearch}
      />
      <span className="absolute right-3 top-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </span>
    </>
  );
}
