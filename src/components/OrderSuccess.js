import React, { useState } from "react";
import { Link } from "react-router-dom";

function OrderSuccess() {
  const [showTrackingInfo, setShowTrackingInfo] = useState(false);

  const handleTrackOrder = () => {
    setShowTrackingInfo(true);
  };

  return (
    <div className="order-success-container">
      <div className="order-success-content">
        <div className="success-animation">✓</div>
        <h2>Order Placed Successfully!</h2>
        <p>Thank you for your purchase. Your order has been confirmed.</p>
        <p>We'll send you a shipping confirmation email when your order ships.</p>
        
        {showTrackingInfo ? (
          <div className="tracking-info">
            <h3>Tracking Information</h3>
            <p>Your order is being processed and will be shipped soon.</p>
            <p>Tracking Number: <strong>TRK-{Math.random().toString(36).substr(2, 9).toUpperCase()}</strong></p>
            <p>Estimated Delivery: {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
            <button 
              onClick={() => setShowTrackingInfo(false)}
              className="continue-shopping-btn"
            >
              Close Tracking
            </button>
          </div>
        ) : (
          <div className="success-actions">
            <Link to="/" className="continue-shopping-btn">
              Continue Shopping
            </Link>
            <button onClick={handleTrackOrder} className="track-order-btn">
              Track Your Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderSuccess;