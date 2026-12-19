import Header from "./components/Header.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Footer from "./components/Footer.jsx";
import products from "./data/products.js";

function App() {
  return (
    <>
      <Header cartCount={0} />
      <main>
        <section className="hero container">
          <h1>
            Everything you love, <span className="logo-accent">one store.</span>
          </h1>
          <p>
            Browse the OmniStore collection — quality everyday products,
            honest prices, zero fuss.
          </p>
        </section>

        <section className="shop-section container">
          <ProductGrid products={products} />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
