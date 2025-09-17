'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const offers = [
  "🔥 50% OFF on all shoes!",
  "🚚 Free Shipping on orders over $99",
  "🎁 Buy 1 Get 1 Free on select items",
  "⚡ Flash Sale: Ends Tonight!",
];

const featuredProducts = [
  { id: 1, name: 'Running Shoes', price: '$120', image: '/shoes.jpg' },
  { id: 2, name: 'Smart Watch', price: '$89', image: '/watch.jpg' },
  { id: 3, name: 'Wireless Headphones', price: '$59', image: '/Wireless.jpg' },
];

const Home = () => {
  const [currentOffer, setCurrentOffer] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentOffer((prev) => (prev + 1) % offers.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">QuickCart</h1>
        <p className="text-lg text-gray-500">Your one-stop modern shopping solution.</p>

        {/* Auto-Scrolling Offer Banner */}
        <div className="mt-6 bg-blue-600 text-white py-3 px-4 rounded text-sm font-medium shadow">
          {offers[currentOffer]}
        </div>

        <nav className="mt-6 space-x-4">
          <Link href="/products" className="text-blue-600 hover:underline">Products</Link>
          <Link href="/contact" className="text-blue-600 hover:underline">Contact</Link>
        </nav>
      </header>

      {/* Featured Products */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {featuredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition">
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={300}
              className="w-full h-60 object-cover rounded-t-lg"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-800">{product.name}</h2>
              <p className="text-gray-500">{product.price}</p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Home;
