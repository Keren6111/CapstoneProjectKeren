import { X } from "lucide-react";
import CartItem from "./CartItem";

function Cart({ cart = [], subtotal, onClose, onChangeQuantity, onRemove }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="cart-panel" onClick={(event) => event.stopPropagation()}>
        <div className="cart-heading">
          <div>
            <p className="eyebrow">YOUR SELECTION</p>
            <h2>Your Shopping Bag ({cart.length})</h2>
          </div>

          <button
            className="close-button"
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
          >
            <X size={22} />
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="message">Your shopping bag is currently empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onChangeQuantity={onChangeQuantity}
                  onRemove={onRemove}
                />
              ))}
            </div>

            <div className="subtotal">
              <span>Subtotal</span>
              <strong>${Number(subtotal).toFixed(2)}</strong>
            </div>

            <p className="cart-note">
              Shipping and taxes are calculated at checkout.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
