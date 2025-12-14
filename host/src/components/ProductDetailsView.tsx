import React, { Suspense, lazy } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import { BackButton } from './BackButton';
import { Product } from '../types';

// Lazy load the remote ProductCard component
const RemoteProductCard = lazy(() => import('remote_app/ProductCard'));

interface ProductDetailsViewProps {
  product: Product;
  onAddToCart: () => void;
  onClose: () => void;
}

export const ProductDetailsView: React.FC<ProductDetailsViewProps> = ({
  product,
  onAddToCart,
  onClose,
}) => {
  return (
    <div>
      <BackButton onClick={onClose} />

      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="mb-4">
          <span className="text-sm text-primary-600 font-semibold">
            🔗 Loaded from Remote Micro Frontend
          </span>
        </div>
        <ErrorBoundary
          fallback={
            <div className="text-center py-12">
              <p className="text-red-600 mb-4">
                Failed to load remote component. Make sure the remote app is
                running.
              </p>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Go Back
              </button>
            </div>
          }
        >
          <Suspense
            fallback={
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">
                    Loading product details from remote app...
                  </p>
                </div>
              </div>
            }
          >
            <RemoteProductCard product={product} onAddToCart={onAddToCart} />
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  );
};

