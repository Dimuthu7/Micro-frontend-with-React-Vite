import React from 'react';
import { ProductList } from './ProductList';
import { Product } from '../types';

interface ProductListViewProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

export const ProductListView: React.FC<ProductListViewProps> = ({
  products,
  onProductClick,
}) => {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          Our Products
        </h2>
        <p className="text-gray-600">
          Click on any product to view detailed information loaded from the
          remote micro frontend
        </p>
      </div>
      <ProductList products={products} onProductClick={onProductClick} />
    </div>
  );
};

