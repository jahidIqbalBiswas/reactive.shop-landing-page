# React E-Commerce Cart Application

This is a **dynamic React-based E-Commerce application** built using **Context API** and **useReducer** for state management. The project demonstrates product listing, cart management, stock handling, search, sorting, and order summary calculation.

---

## Features

### 🛍 Your Products Section

- Displays products dynamically from a dummy **array of objects**.
- Each product card shows:
  - Product Image
  - Name
  - Price
  - Stock
  - Rating
  - Add to Cart / Remove from Cart button
- **Stock management:** If a product's stock is 0, the "Add to Cart" button is disabled.

### 🛒 Cart Management

- Click **Add to Cart** → Product moves to **YOUR CART** section.
- Add/Remove products dynamically.
- **Quantity control:** Each cart item has `+` and `-` buttons.
  - Maximum quantity = Available stock
  - Minimum quantity = 1
- Stock updates dynamically in both **Your Products** and **YOUR CART** sections.
- Remove product from cart with `×` button.
- **Order Summary**:
  - Subtotal calculation based on price × quantity
  - 20% discount applied automatically
  - Delivery Fee added
  - Total Amount dynamically calculated

### 🔍 Search & Sorting

- **Search bar** filters products by name.
- **Sort By** dropdown supports:
  - Popularity
  - Newest
  - Price

### ⚡ State Management

- Entire app uses **Context API** and **useReducer**.
- Centralized state for products and cart ensures consistent stock management and UI updates.

---

## Dummy Data Structure

```javascript
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 50,
    image: "/images/headphones.jpg",
    stock: 10,
    rating: 4.5,
    createdAt: "2025-10-01",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 80,
    image: "/images/watch.jpg",
    stock: 5,
    rating: 4.8,
    createdAt: "2025-10-10",
  },
  // Add more products as needed
];
```

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/jahidIqbalBiswas/reactive.shop-landing-page
```

2. Navigate to the project directory:

```bash
cd reactive.shop-landing-page
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

The app should now be running at `http://localhost:5173`.

---

## Folder Structure

```
reactive.shop-landing-page/
│
├── public/                 # Public assets like images
├── src/
│   ├── components/         # React components (ProductCard, Cart, Header, etc.)
│   ├── context/            # Context API + useReducer setup
│   ├── data/               # Dummy products array
│   ├── pages/              # Main pages
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

---

## Usage

1. Browse **Your Products** section.
2. Click **Add to Cart** to add products to the cart.
3. Adjust quantities using `+` or `-` buttons in the cart.
4. Remove product using the `×` button.
5. Search products using the search bar.
6. Sort products using the **Sort By** dropdown.
7. Check **Order Summary** for subtotal, discount, delivery fee, and total amount.

---

## Tech Stack

- **React.js**
- **Context API** for global state
- **useReducer** for state management
- **JavaScript ES6+**
- **CSS / Tailwind (optional)** for styling

---

## Contributing

Feel free to fork this repository, create new features, or improve the code. Pull requests are welcome!

---

## License

MIT License © 2025
