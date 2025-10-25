export const api = {
  getProducts: async () => {
    const response = await fetch('http://localhost:3000/products');
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },
  addToCart: async (userId: number, productId: number, quantity: number) => {
    const response = await fetch('http://localhost:3000/cart/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, productId, quantity }),
    });
    if (!response.ok) throw new Error('Failed to add to cart');
    return response.json();
  },
};