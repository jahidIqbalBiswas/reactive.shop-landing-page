import AnnouncementBar from "./AnnouncementBar";
import Footer from "./Footer";
import Header from "./Header";
import Newsletter from "./Newsletter";
import CartList from "./shop/CartList";
import ProductList from "./shop/ProductList";

export default function Page() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="container mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <ProductList />
          <CartList />
        </div>
      </main>
      <Newsletter />
      <Footer />
    </>
  );
}
