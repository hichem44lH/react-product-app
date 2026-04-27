import React from 'react';
import product from '../product';

function Price() {
  return (
    <div className="product-price">
      <span className="price-tag">${product.price.toFixed(2)}</span>
      <span className="price-badge">Best Seller</span>
    </div>
  );
}

export default Price;