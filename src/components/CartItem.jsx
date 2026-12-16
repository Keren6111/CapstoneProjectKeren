import { Plus, Minus, Trash2 } from "lucide-react";

function CartItem({ item, onChangeQuantity, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} />

      <div className="cart-item-info">
        <h3>{item.title}</h3>

        <p>${Number(item.price).toFixed(2)}</p>

        <div className="quantity">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => onChangeQuantity(item.id, -1)}
          >
            <Minus size={14} />
          </button>

          <span>{item.quantity}</span>

          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => onChangeQuantity(item.id, 1)}
          >
            <Plus size={14} />
          </button>

          <button
            type="button"
            aria-label="Remove item"
            onClick={() => onRemove(item.id)}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
