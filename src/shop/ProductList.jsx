import { useContext, useEffect, useState } from "react";
import { ProductContext } from "../contexts";
import NotFound from "../NotFound";
import ProductCard from "./ProductCard";
export default function ProductList() {
  const { products, dispatch } = useContext(ProductContext);
  const [sortOrder, setSortOrder] = useState("mostPopular");
  function handleSort(e) {
    const order = e.target.value;
    setSortOrder(order);
  }
  useEffect(() => {
    dispatch({
      type: "SORT_PRODUCTS",
      payload: sortOrder,
    });
  }, [sortOrder]);
  return (
    <div className="lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Your Products</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm">Sort by:</span>
          <select
            className="border rounded-md px-2 py-1 text-sm"
            value={sortOrder}
            onChange={handleSort}
          >
            {/* <option value="default">Default</option> */}
            <option value="mostPopular">Most Popular</option>
            <option value="newest">Newest</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="product-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <NotFound />
        )}
      </div>
    </div>
  );
}
