import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import LoadingSpinner from "./LoadingSpinner";

const products = [
  { 
    id: 1, 
    name: "Apple", 
    category: "Fruits", 
    price: 2.49, 
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400", 
    description: "Fresh and crunchy organic apples" 
  },
  { 
    id: 2, 
    name: "Banana", 
    category: "Fruits", 
    price: 1.29, 
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400", 
    description: "Ripe and sweet bananas from Ecuador" 
  },
  { 
    id: 3, 
    name: "Carrot", 
    category: "Vegetables", 
    price: 1.99, 
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400", 
    description: "Organic fresh carrots, perfect for salads" 
  },
  { 
    id: 4, 
    name: "Milk", 
    category: "Dairy", 
    price: 3.49, 
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400", 
    description: "Fresh whole milk, 1 gallon" 
  },
  { 
    id: 5, 
    name: "Cheese", 
    category: "Dairy", 
    price: 5.99, 
    image: "https://images.unsplash.com/photo-1525059337994-6f2a6a2b25b0?w=400", 
    description: "Aged cheddar cheese, 8oz block" 
  },
  { 
    id: 6, 
    name: "Tomato", 
    category: "Vegetables", 
    price: 2.99, 
    image: "https://images.unsplash.com/photo-1561136594-7f68413baa99?w=400", 
    description: "Vine-ripened tomatoes, perfect for salads" 
  },
  { 
    id: 7, 
    name: "Bread", 
    category: "Bakery", 
    price: 2.99, 
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400", 
    description: "Fresh whole grain bread, sliced" 
  },
  { 
    id: 8, 
    name: "Eggs", 
    category: "Dairy", 
    price: 3.99, 
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400", 
    description: "Farm fresh organic eggs, 12 count" 
  },
  { 
    id: 9, 
    name: "Orange", 
    category: "Fruits", 
    price: 3.49, 
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400", 
    description: "Sweet and juicy California oranges" 
  },
  { 
    id: 10, 
    name: "Strawberries", 
    category: "Fruits", 
    price: 4.99, 
    image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=400", 
    description: "Fresh organic strawberries, 1lb package" 
  },
  { 
    id: 11, 
    name: "Broccoli", 
    category: "Vegetables", 
    price: 2.29, 
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400", 
    description: "Fresh green broccoli crowns" 
  },
  { 
    id: 12, 
    name: "Chicken Breast", 
    category: "Meat", 
    price: 8.99, 
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400", 
    description: "Boneless skinless chicken breast, 1lb" 
  },
  { 
    id: 13, 
    name: "Salmon", 
    category: "Seafood", 
    price: 12.99, 
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400", 
    description: "Fresh Atlantic salmon fillets" 
  },
  { 
    id: 14, 
    name: "Pasta", 
    category: "Pantry", 
    price: 1.99, 
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400", 
    description: "Organic spaghetti, 16oz" 
  },
  { 
    id: 15, 
    name: "Rice", 
    category: "Pantry", 
    price: 4.49, 
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400", 
    description: "Jasmine rice, 2lb bag" 
  },
  { 
    id: 16, 
    name: "Coffee", 
    category: "Beverages", 
    price: 7.99, 
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400", 
    description: "Premium ground coffee, 12oz" 
  },
  { 
    id: 17, 
    name: "Olive Oil", 
    category: "Pantry", 
    price: 9.99, 
    image: "https://images.unsplash.com/photo-1562848108-cc6983bcb613?w=400", 
    description: "Extra virgin olive oil, 16oz" 
  },
  { 
    id: 18, 
    name: "Yogurt", 
    category: "Dairy", 
    price: 1.29, 
    image: "https://images.unsplash.com/photo-1534349762230-e0cadf78f5ea?w=400", 
    description: "Greek yogurt, vanilla flavor, 5.3oz" 
  },
  { 
    id: 19, 
    name: "Ice Cream", 
    category: "Frozen", 
    price: 4.99, 
    image: "https://images.unsplash.com/photo-1563806226812-4982656c9d7f?w=400", 
    description: "Premium vanilla ice cream, 1 pint" 
  },
  { 
    id: 20, 
    name: "Potato Chips", 
    category: "Snacks", 
    price: 2.99, 
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400", 
    description: "Classic potato chips, 8oz bag" 
  },
  { 
    id: 21, 
    name: "Chocolate", 
    category: "Snacks", 
    price: 3.49, 
    image: "https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=400", 
    description: "Dark chocolate bar, 3.5oz" 
  },
  { 
    id: 22, 
    name: "Cereal", 
    category: "Breakfast", 
    price: 3.99, 
    image: "https://images.unsplash.com/photo-1627485937980-221c4bc24b1d?w=400", 
    description: "Whole grain oat cereal, 12oz" 
  },
  { 
    id: 23, 
    name: "Orange Juice", 
    category: "Beverages", 
    price: 3.49, 
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400", 
    description: "Fresh squeezed orange juice, 64oz" 
  },
  { 
    id: 24, 
    name: "Butter", 
    category: "Dairy", 
    price: 4.29, 
    image: "https://images.unsplash.com/photo-1549746423-a5cb8a0b4a99?w=400", 
    description: "Unsalted butter, 16oz" 
  }
];

function ProductList({ onAddToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationProduct, setNotificationProduct] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product) => {
    onAddToCart(product);
    setNotificationProduct(product.name);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="product-list-container">
      <h2 className="page-title">Our Products</h2>
      <p className="page-subtitle">Fresh groceries delivered to your door</p>

      {/* Search + Filter */}
      <div className="filter-container">
        <div className="search-box">
          <i className="search-icon">🔍</i>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="category-filter"
        >
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Notification */}
      {showNotification && (
        <div className="notification">
          {notificationProduct} added to cart!
        </div>
      )}

      {/* Product Cards */}
      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={handleAddToCart} 
            />
          ))
        ) : (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductList;