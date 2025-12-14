/// <reference types="vite/client" />

declare module 'remote_app/ProductCard' {
  import { ComponentType } from 'react';
  import { Product } from './types';

  interface ProductCardProps {
    product: Product;
    onAddToCart: () => void;
  }

  const ProductCard: ComponentType<ProductCardProps>;
  export default ProductCard;
}

