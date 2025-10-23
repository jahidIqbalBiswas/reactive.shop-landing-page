import { useReducer } from "react";
import { ToastContainer } from "react-toastify";
import { CartContext, ProductContext } from "./contexts";
import Page from "./Page";
import { initialState, reducer } from "./reducers/reducer.js";
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <ProductContext.Provider value={{ products: state.products, dispatch }}>
      <CartContext.Provider value={{ cartItems: state.cartItems, dispatch }}>
        <Page />
        <ToastContainer position="bottom-right" />
      </CartContext.Provider>
    </ProductContext.Provider>
  );
}
