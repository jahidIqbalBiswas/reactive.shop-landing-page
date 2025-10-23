import { useContext } from "react";
import { toast } from "react-toastify";
import { CartContext } from "../contexts";
import { getImgUrl } from "../utils/product-utils";
export default function CartItem({ item }) {
  const { dispatch } = useContext(CartContext);
  function handleIncrementQuantity(item) {
    dispatch({
      type: "INCREMENT_QUANTITY",
      payload: item,
    });
  }
  function handleDecrementQuantity(item) {
    dispatch({
      type: "DECREMENT_QUANTITY",
      payload: item,
    });
  }
  function handleRemoveFromCart(item) {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: item,
    });
    toast.warning(`${item.title} removed from the cart.`);
  }
  return (
    <div className="flex items-start space-x-4 pb-4 border-b border-gray-200 mb-4">
      <div className="w-16 h-16 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center">
        <img
          src={getImgUrl(item.image)}
          alt="Gradient Graphic T-shirt"
          className="h-full w-auto object-cover"
        />
      </div>
      <div className="flex-grow">
        <div className="flex justify-between">
          <h3 className="font-medium capitalize">{item.title}</h3>
          <span
            className="text-red-500 text-sm cursor-pointer"
            onClick={() => handleRemoveFromCart(item)}
          >
            ×
          </span>
        </div>
        <p className="text-sm text-gray-500 capitalize">size: {item.size}</p>
        <p className="text-sm text-gray-500 capitalize">Color: {item.color}</p>
        <div className="flex justify-between items-center mt-2">
          <p className="font-bold">${item.price}</p>
          <div className="flex items-center space-x-2">
            <button
              className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center"
              onClick={() => handleDecrementQuantity(item)}
            >
              −
            </button>
            <span className="text-sm">{item.quantity}</span>
            <button
              className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center"
              onClick={() => handleIncrementQuantity(item)}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
