import React from "react";
import { Link } from "react-router-dom";

function Cart({ cartItems = [], updateQuantity, removeFromCart }) {
  const total = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.qty || 0),
    0
  );

  const handleRemove = (id, name) => {
    if (window.confirm(`Remove ${name} from cart?`)) {
      removeFromCart(id);
    }
  };

  return (
    <div className="cart-container">
      <h2 className="page-title">Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started</p>
          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-category">{item.category}</p>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button
                      onClick={() => updateQuantity(item.id, item.qty - 1)}
                      disabled={item.qty <= 1}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity-value">{item.qty}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.qty + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item-subtotal">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleRemove(item.id, item.name)}
                    className="remove-item-btn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{total > 0 ? "$5.00" : "$0.00"}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${(total > 0 ? total + 5 : 0).toFixed(2)}</span>
              </div>
              <Link to="/checkout" className="checkout-btn">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}


const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', sans-serif",
  },
  title: {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "20px",
  },
  empty: {
    textAlign: "center",
    color: "#888",
  },
  itemsContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    marginBottom: "30px",
  },
  itemCard: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    width: "250px",
    background: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  itemName: {
    marginBottom: "10px",
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },
  itemPrice: {
    marginBottom: "10px",
    color: "#555",
  },
  quantityContainer: {
    display: "flex",
    alignItems: "center",
    marginBottom: "10px",
    gap: "10px",
  },
  qtyButton: {
    padding: "4px 10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    cursor: "pointer",
    background: "#f0f0f0",
    transition: "background 0.2s",
  },
  qtyValue: {
    fontWeight: "500",
    minWidth: "20px",
    textAlign: "center",
  },
  subtotal: {
    marginBottom: "10px",
    fontWeight: "500",
    color: "#2c3e50",
  },
  removeButton: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    background: "#e74c3c",
    color: "#fff",
    cursor: "pointer",
    transition: "opacity 0.2s",
  },
  checkoutSection: {
    textAlign: "center",
    marginTop: "20px",
  },
  total: {
    marginBottom: "15px",
    fontSize: "20px",
    fontWeight: "600",
  },
  checkoutButton: {
    padding: "12px 25px",
    fontSize: "16px",
    fontWeight: "600",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "green",
    color: "#fff",
    cursor: "pointer",
    transition: "opacity 0.2s",
  },
  disabledButton: {
    backgroundColor: "#aaa",
    cursor: "not-allowed",
    opacity: 0.6,
  },
};

export default Cart;
