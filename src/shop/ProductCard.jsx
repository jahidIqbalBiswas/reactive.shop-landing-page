import { useContext } from "react";
import { toast } from "react-toastify";
import { CartContext, ProductContext } from "../contexts";
import { getImgUrl } from "../utils/product-utils";
import Rating from "./Rating";

export default function ProductCard({ product }) {
  const { cartItems } = useContext(CartContext);
  const { dispatch } = useContext(ProductContext);
  const findInCart = (id) => cartItems.find((item) => item.id === id);
  function handleAddToCart(product) {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
    toast.success(`${product.title} added to the cart.`);
  }
  function handleRemoveFromCart(product) {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: product,
    });
    toast.warning(`${product.title} removed from the cart.`);
  }
  return (
    <div className="bg-gray-100 rounded-lg overflow-hidden transition-transform hover:scale-[1.02] duration-300">
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        <img
          src={getImgUrl(product.image)}
          alt={product.title}
          className="h-full w-auto object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium">{product.title}</h3>
        <div className="flex items-center justify-between">
          <Rating rating={product.rating} />
          <span className="text-xs text-gray-700">({product.stock} left)</span>
        </div>
        <p className="font-bold">${product.price}</p>
        {findInCart(product.id) ? (
          <button
            className="w-full mt-2 bg-red-800 py-1 text-gray-100 rounded flex items-center justify-center"
            onClick={() => handleRemoveFromCart(product)}
          >
            Remove from Cart
          </button>
        ) : (
          <button
            className="disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed w-full mt-2 bg-gray-800 py-1 text-gray-100 rounded flex items-center justify-center active:translate-y-1 transition-all active:bg-gray-900"
            onClick={() => handleAddToCart(product)}
            disabled={product.stock <= 0}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
