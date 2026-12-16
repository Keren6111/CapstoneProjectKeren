import { X } from "lucide-react";

function ProductDetails({ product, getCategoryName, onClose, onAddToCart }) {
  if (!product) return null;

  function handleAddToCart() {
    onAddToCart(product);
    onClose();
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <button
          className="close-button"
          type="button"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={22} />
        </button>

        <img src={product.thumbnail} alt={product.title} />

        <div className="modal-info">
          <p className="eyebrow">{getCategoryName(product.category)}</p>

          <h2>{product.title}</h2>

          <p className="rating">★ {product.rating || "No rating"}</p>

          <h3>${Number(product.price).toFixed(2)}</h3>

          <p>
            {product.description || "Discover this piece from our collection."}
          </p>

          <button
            className="add-button"
            type="button"
            onClick={handleAddToCart}
          >
            ADD TO BAG
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
