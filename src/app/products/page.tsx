'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const allProducts = [
  { id: 1, name: 'Running Shoes', price: '$120', image: '/shoes.jpg' },
  { id: 2, name: 'Smart Watch', price: '$89', image: '/watch.jpg' },
  { id: 3, name: 'Wireless Headphones', price: '$59', image: '/Wireless.jpg' },
  { id: 4, name: 'Bluetooth Speaker', price: '$45', image: '/Bluetooth.jpg' },
  { id: 5, name: 'Laptop Stand', price: '$29', image: '/Laptop.jpg' },
];

const Products = () => {
  return (
    <main className="min-h-screen bg-white px-8 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">All Products</h1>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {allProducts.map((product) => (
          <div key={product.id} className="bg-gray-100 rounded-lg shadow hover:shadow-md transition">
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={300}
              className="w-full h-60 object-cover rounded-t-lg"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-blue-600 font-medium">{product.price}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="text-center mt-10">
        <Link href="/" className="text-blue-500 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
};

export default Products;
