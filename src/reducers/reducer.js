import { getAllProducts } from "../data/products";
const initialState = {
  products: getAllProducts(),
  cartItems: [],
};
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const updatedCart = [...state.cartItems, { ...product, quantity: 1 }];
      const updatedProducts = state.products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      );

      return { ...state, cartItems: updatedCart, products: updatedProducts };
    }
    case "REMOVE_FROM_CART": {
      const product = action.payload;
      const cartItem = state.cartItems.find((item) => item.id === product.id);
      const updatedCart = state.cartItems.filter(
        (item) => item.id !== product.id
      );
      const updatedProducts = state.products.map((p) =>
        p.id === product.id
          ? { ...p, stock: p.stock + (cartItem ? cartItem.quantity : 0) }
          : p
      );

      return { ...state, cartItems: updatedCart, products: updatedProducts };
    }
    case "INCREMENT_QUANTITY": {
      const product = action.payload;
      if (state.products.find((p) => p.id === product.id).stock <= 0)
        return state;
      const updatedCart = state.cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      const updatedProducts = state.products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      );
      return { ...state, products: updatedProducts, cartItems: updatedCart };
    }
    case "DECREMENT_QUANTITY": {
      const product = action.payload;
      if (product.quantity <= 1) return state;
      const updatedCart = state.cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item
      );
      const updatedProducts = state.products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock + 1 } : p
      );
      return { ...state, cartItems: updatedCart, products: updatedProducts };
    }
    case "SORT_PRODUCTS": {
      const sortedProducts = [...state.products];
      const sortOrder = action.payload;
      if (sortOrder === "mostPopular")
        sortedProducts.sort((a, b) => b.rating - a.rating);
      if (sortOrder === "newest")
        sortedProducts.sort(
          (a, b) => new Date(b.creationDate) - new Date(a.creationDate)
        );
      if (sortOrder === "lowToHigh")
        sortedProducts.sort((a, b) => a.price - b.price);
      if (sortOrder === "highToLow")
        sortedProducts.sort((a, b) => b.price - a.price);
      return { ...state, products: sortedProducts };
    }
    case "SEARCH_PRODUCTS": {
      const query = action.payload.query;
      if (query === "") {
        return { ...state, products: action.payload.allProducts };
      } else {
        const filtered = state.products.filter((product) =>
          product.title.toLowerCase().includes(query.toLowerCase())
        );
        return { ...state, products: filtered };
      }
    }
    default:
      return state;
  }
};
export { initialState, reducer };
