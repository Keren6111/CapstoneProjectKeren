import ProductCard from "./ProductCard";

function ProductList({
  products = [],
  getCategoryName,
  onAddToCart,
  onSelectProduct,
  favorites = [],
  onToggleFavorite,
}) {
  if (products.length === 0) {
    return (
      <p className="message">
        No products found. Try another search or category.
      </p>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          categoryName={getCategoryName(product.category)}
          onAddToCart={onAddToCart}
          onSelectProduct={onSelectProduct}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
          favorites={favorites}
        />
      ))}
    </div>
  );
}

export default ProductList;
