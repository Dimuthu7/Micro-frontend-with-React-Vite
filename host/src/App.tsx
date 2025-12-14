import { useState } from 'react';
import { Header } from './components/Header';
import { ProductListView } from './components/ProductListView';
import { ProductDetailsView } from './components/ProductDetailsView';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { products } from './data/products';
import { Product } from './types';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartCount, setCartCount] = useState(0);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleAddToCart = () => {
    if (selectedProduct) {
      setCartCount((prev) => prev + 1);
    }
  };

  const handleCloseDetails = () => {
    setSelectedProduct(null);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <Header cartCount={cartCount} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {!selectedProduct ? (
            <ProductListView
              products={products}
              onProductClick={handleProductClick}
            />
          ) : (
            <ProductDetailsView
              product={selectedProduct}
              onAddToCart={handleAddToCart}
              onClose={handleCloseDetails}
            />
          )}
        </main>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}

export default App;

