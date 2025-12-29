"use client";
// @ts-ignore
import "../styles/cartModal.css";

export interface CartModalProps {
  showCart: boolean;
  cart: any[];
  loadingBuy: boolean;
  total: number;
  removeFromCart: (title: string) => void;
  clearCart: () => void;
  handleBuy: () => void;
  setShowCart: (show: boolean) => void;
}

export default function CartModal({
  showCart,
  cart,
  loadingBuy,
  total,
  removeFromCart,
  clearCart,
  handleBuy,
  setShowCart,
}: CartModalProps) {
  if (!showCart) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-title">Shopping Cart</div>
        {cart.length === 0 ? (
          <div className="cart-empty">Your cart is empty.</div>
        ) : loadingBuy ? (
          <div className="cart-loading">
            <div className="loading-spinner" />
            <div className="cart-loading-message">Processing your purchase...</div>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map((movie) => (
                <li key={movie.title} className="cart-item">
                  <span>{movie.title}</span>
                  <span>${movie.price}</span>
                  <button
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(movie.title)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <div className="cart-total">
              <span>Total:</span>
              <span>${total}</span>
            </div>
            <div className="cart-actions">
              <button className="cart-clear-btn" onClick={clearCart}>
                Clear Cart
              </button>
              <button className="cart-buy-btn" onClick={handleBuy}>
                Buy
              </button>
            </div>
          </>
        )}
        <div className="modal-actions">
          <button className="modal-btn modal-cancel" onClick={() => setShowCart(false)} disabled={loadingBuy}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
