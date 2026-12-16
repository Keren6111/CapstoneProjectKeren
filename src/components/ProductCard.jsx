import { Heart } from "lucide-react";

function ProductCard({
  product,
  categoryName,
  onAddToCart,
  onSelectProduct,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        <span className="category-tag">{categoryName}</span>

        <button
          className="heart-button"
          type="button"
          aria-label={isFavorite ? "Remove from favourites" : "Favourite product"}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">{categoryName}</p>
        <h3>{product.title}</h3>

        <div className="product-bottom">
          <strong>${Number(product.price).toFixed(2)}</strong>

          <button
            className="add-button"
            type="button"
            onClick={() => onAddToCart(product)}
          >
            ADD TO BAG
          </button>
        </div>

        <button
          className="details-button"
          type="button"
          onClick={() => onSelectProduct(product)}
        >
          VIEW DETAILS
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
