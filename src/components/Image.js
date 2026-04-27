import React from 'react';
import product from '../product';

function Image() {
  return (
    <div className="product-image-wrapper">
      <img 
        src={product.image} 
        alt={product.name}
        className="product-image"
      />
      <div className="image-overlay">
        <span className="overlay-text">Premium Quality</span>
      </div>
    </div>
  );
}

export default Image;