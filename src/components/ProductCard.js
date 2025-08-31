import React, { useState } from "react";

function ProductCard({ product, onAddToCart }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    onAddToCart(product);
    setTimeout(() => setIsAdding(false), 500);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        {!imageLoaded && <div className="image-placeholder"></div>}
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
          onLoad={() => setImageLoaded(true)}
          style={{ opacity: imageLoaded ? 1 : 0 }}
        />
        <div className="product-category">{product.category}</div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button 
            onClick={handleAddToCart}
            className={`add-to-cart-btn ${isAdding ? 'adding' : ''}`}
            disabled={isAdding}
          >
            {isAdding ? '✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;