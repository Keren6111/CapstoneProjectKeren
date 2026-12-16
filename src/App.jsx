import { useEffect, useState } from "react";
import { ShoppingBag, Search, SlidersHorizontal } from "lucide-react";

import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";

import "./App.css";

const categories = [
  { id: "womens-dresses", label: "Dresses" },
  { id: "tops", label: "Tops & Shirts" },
  { id: "womens-shoes", label: "Women's Shoes" },
  { id: "womens-bags", label: "Bags" },
  { id: "womens-jewellery", label: "Jewellery" },
  { id: "mens-shirts", label: "Men's Clothing" },
  { id: "mens-shoes", label: "Men's Shoes" },
  { id: "mens-watches", label: "Watches" },
  { id: "sunglasses", label: "Sunglasses" },
];

// Additional boutique products for the frontend demo.
const boutiqueProducts = [
  {
    id: 1001,
    title: "Ankara Print Statement Dress",
    price: 79.99,
    category: "womens-dresses",
    rating: 4.9,
    description:
      "A vibrant Ankara-inspired dress featuring colourful patterns and a statement silhouette.",
    thumbnail:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600",
  },
  {
    id: 1002,
    title: "African Print Button-Up Shirt",
    price: 54.99,
    category: "tops",
    rating: 4.8,
    description:
      "A colourful printed shirt inspired by contemporary African fashion.",
    thumbnail:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
  },
  {
    id: 1003,
    title: "Colourful Beaded Bracelet",
    price: 24.99,
    category: "womens-jewellery",
    rating: 4.9,
    description:
      "A playful beaded accessory that adds colour and personality to any outfit.",
    thumbnail:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
  },
  {
    id: 1004,
    title: "Statement Beaded Earrings",
    price: 29.99,
    category: "womens-jewellery",
    rating: 4.7,
    description:
      "Eye-catching statement earrings inspired by colourful handcrafted accessories.",
    thumbnail:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
  },
  {
    id: 1005,
    title: "Ankara Print Tote Bag",
    price: 39.99,
    category: "womens-bags",
    rating: 4.8,
    description:
      "A colourful statement bag inspired by traditional African textile patterns.",
    thumbnail:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600",
  },
];

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("skyboutique-cart")) || [];
    } catch {
      return [];
    }
  });
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("skyboutique-favorites")) || [];
    } catch {
      return [];
    }
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  useEffect(() => {
    localStorage.setItem("skyboutique-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("skyboutique-favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Fetch products from DummyJSON.
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=194")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load products.");
        }
        return response.json();
      })
      .then((data) => {
        const allowedCategories = categories.map((category) => category.id);

        const fashionProducts = data.products.filter((product) =>
          allowedCategories.includes(product.category),
        );

        setProducts([...boutiqueProducts, ...fashionProducts]);
      })
      .catch(() => {
        setProducts(boutiqueProducts);
      })
      .finally(() => setLoading(false));
  }, []);

  // Add a product or increase its quantity if it is already in the cart.
  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  // Change the quantity of a cart item.
  function changeQuantity(id, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  // Remove an item completely from the cart.
  function removeFromCart(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    );
  }

  // Select or deselect a category filter.
  function toggleCategory(categoryId) {
    setSelectedCategories((current) =>
      current.includes(categoryId)
        ? current.filter((item) => item !== categoryId)
        : [...current, categoryId],
    );
  }

  // Search products by title or category.
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    return matchesSearch && matchesCategory;
  });

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Convert category IDs into readable labels.
  function getCategoryName(id) {
    return (
      categories.find((category) => category.id === id)?.label || "Fashion"
    );
  }

  return (
    <div className="app">
      <div className="announcement">
        DISCOVER YOUR STYLE · YOUR STYLE, YOUR STORY ♡
      </div>

      <header className="navbar">
        <a href="#home" className="logo">
          SKY<span>boutique.</span>
        </a>

        <nav>
          <a href="#home">HOME</a>
          <a href="#shop">SHOP</a>
          <a href="#about">OUR STORY</a>
        </nav>

        <div className="nav-actions">
          <button
            className="icon-button"
            onClick={() => document.getElementById("search-input")?.focus()}
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          <button
            className="icon-button"
            onClick={() => setCartOpen(true)}
            aria-label="Shopping bag"
          >
            <ShoppingBag size={20} />
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">THE ART OF PERSONAL STYLE</p>
            <h1>
              Wear what makes you <em>you.</em>
            </h1>
            <p>
              From everyday essentials to statement pieces, discover fashion
              that celebrates individuality.
            </p>
            <a href="#shop" className="hero-button">
              DISCOVER THE COLLECTION ♡
            </a>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
              alt="Fashion editorial featuring stylish outfits"
            />
            <div className="hero-image-label">
              <span>THE NEW EDIT</span>
              <strong>Style without limits.</strong>
            </div>
          </div>
        </section>

        <section className="intro-strip">
          <span>FASHION</span>
          <span>✦</span>
          <span>ACCESSORIES</span>
          <span>✦</span>
          <span>JEWELLERY</span>
          <span>✦</span>
          <span>PERSONAL STYLE</span>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <p className="eyebrow">CURATED FOR YOUR EVERYDAY</p>
            <h2>The Collection</h2>
            <p>Find pieces that tell your story.</p>
          </div>

          <div className="shop-toolbar">
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={17} />
              {showFilters ? "HIDE FILTERS" : "SHOW FILTERS"}
            </button>

            <SearchBar search={search} setSearch={setSearch} />

            <span className="result-count">
              {filteredProducts.length} ITEMS
            </span>
          </div>

          <div className={`shop-layout ${!showFilters ? "no-sidebar" : ""}`}>
            {showFilters && (
              <aside className="filter-sidebar">
                <h3>FILTERS</h3>

                <div className="filter-group">
                  <h4>CATEGORY</h4>

                  {categories.map((category) => (
                    <label className="filter-option" key={category.id}>
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category.id)}
                        onChange={() => toggleCategory(category.id)}
                      />
                      <span>{category.label}</span>
                    </label>
                  ))}
                </div>

                <button
                  className="clear-filters"
                  onClick={() => {
                    setSelectedCategories([]);
                    setSearch("");
                  }}
                >
                  CLEAR ALL
                </button>
              </aside>
            )}

            <div className="products-area">
              {loading && (
                <p className="message">Preparing the collection... ♡</p>
              )}

              {error && <p className="message error">{error}</p>}

              {!loading && !error && (
                <ProductList
                  products={filteredProducts}
                  getCategoryName={getCategoryName}
                  onAddToCart={addToCart}
                  onSelectProduct={setSelectedProduct}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                />
              )}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900"
              alt="Carefully styled fashion and clothing"
            />
          </div>

          <div className="about-content">
            <p className="eyebrow">MORE THAN JUST CLOTHES</p>
            <h2>Your style. Your story.</h2>
            <p>
              We believe fashion is a way to express who you are. Explore
              different styles, embrace colour, and find the pieces that make
              you feel like yourself.
            </p>
            <a href="#shop" className="hero-button">
              FIND YOUR STYLE ♡
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">
          SKY<span>boutique.</span>
        </a>
        <p>Fashion is personal. Make it yours.</p>
        <small>© 2026 SKYboutique. All rights reserved.</small>
      </footer>

      <ProductDetails
        product={selectedProduct}
        getCategoryName={getCategoryName}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      {cartOpen && (
        <Cart
          cart={cart}
          subtotal={subtotal}
          onClose={() => setCartOpen(false)}
          onChangeQuantity={changeQuantity}
          onRemove={removeFromCart}
        />
      )}
    </div>
  );
}

export default App;
