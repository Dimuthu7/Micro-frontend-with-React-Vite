import React from 'react';
import ReactDOM from 'react-dom/client';
import ProductCard from './components/ProductCard';
import './index.css';

// Standalone mode for development/testing
const sampleProduct = {
  id: '1',
  name: 'Sample Product',
  description: 'This is a sample product for standalone testing',
  price: 99.99,
  image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
  category: 'Electronics',
  inStock: true,
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Remote App - Standalone Mode
          </h1>
          <p className="text-gray-600">
            This app can run standalone or be consumed by the host app
          </p>
        </div>
        <ProductCard
          product={sampleProduct}
          onAddToCart={() => console.log('Add to cart clicked')}
        />
      </div>
    </div>
  </React.StrictMode>,
);

