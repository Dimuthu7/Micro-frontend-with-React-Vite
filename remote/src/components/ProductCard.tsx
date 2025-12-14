import React from 'react';
import { Product } from '../types';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
}) => {
  return (
    <div className="product-card">
      <div className="product-card-badge">
        <span className="badge-text">🔗 Remote Micro Frontend</span>
      </div>

      <div className="product-card-content">
        <div className="product-image-container">
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
          {!product.inStock && (
            <div className="stock-badge">Out of Stock</div>
          )}
        </div>

        <div className="product-info">
          <div className="product-header">
            <h2 className="product-name">{product.name}</h2>
            <span className="product-category">{product.category}</span>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-footer">
            <div className="price-section">
              <span className="price-label">Price</span>
              <span className="price-value">${product.price.toFixed(2)}</span>
            </div>

            <button
              onClick={onAddToCart}
              disabled={!product.inStock}
              className={`add-to-cart-button ${
                product.inStock ? 'enabled' : 'disabled'
              }`}
            >
              {product.inStock ? (
                <>
                  <svg
                    className="cart-icon"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Add to Cart
                </>
              ) : (
                'Unavailable'
              )}
            </button>
          </div>

          <div className="product-features">
            <div className="feature-item">
              <svg
                className="feature-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Free Shipping</span>
            </div>
            <div className="feature-item">
              <svg
                className="feature-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>30-Day Returns</span>
            </div>
            <div className="feature-item">
              <svg
                className="feature-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span>Secure Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

