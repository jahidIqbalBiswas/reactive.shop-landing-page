import { useContext } from "react";
import { CartContext } from "../contexts";
import CartItem from "./CartItem";
import OrderSummary from "./OrderSummary";
export default function CartList() {
  const { cartItems } = useContext(CartContext);
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-bold mb-6">YOUR CART</h2>
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
        <OrderSummary cartItems={cartItems} />
      </div>
    </div>
  );
}
