import { useState, useEffect } from 'react';
import { api } from '../services/api';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getProducts()
      .then(data => setProducts(data))
      .catch(err => setError('Failed to fetch products: ' + err.message));
  }, []);

  const addToCart = async (productId: number) => {
    try {
      await api.addToCart(1, productId, 1); // userId tạm hardcode
      alert('Added to cart!');
    } catch (err) {
      setError('Failed to add to cart: ' + err.message);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">E-commerce Store</h1>
      {error && <p className="text-red-500">{error}</p>}
      <div className="grid gap-4">
        {products.length === 0 && !error ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          products.map(product => (
            <div key={product.id} className="border p-4 rounded-lg">
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <p>Price: ${product.price}</p>
              <p>Stock: {product.stock}</p>
              <button
                onClick={() => addToCart(product.id)}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                disabled={product.stock === 0}
              >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;