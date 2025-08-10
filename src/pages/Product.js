import React from 'react';

const Products = () => {
  const products = [
    { id: 1, name: 'Laptop', price: 50000 },
    { id: 2, name: 'Smartphone', price: 20000 },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
      {products.map((product) => (
        <div key={product.id} className="p-4 border rounded shadow">
          <h2 className="text-xl font-bold">{product.name}</h2>
          <p>₹{product.price}</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded mt-2">Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Products;
