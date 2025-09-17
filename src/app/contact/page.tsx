'use client';
import React from 'react';
import Link from 'next/link';

const Contact = () => {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="bg-white p-10 rounded-lg shadow-md w-full max-w-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Get in Touch</h1>
        <form className="space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-700">Name</label>
            <input type="text" className="mt-1 w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input type="email" className="mt-1 w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Message</label>
            <textarea className="mt-1 w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Submit
          </button>
        </form>
        <Link href="/" className="block mt-6 text-blue-500 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
};

export default Contact;
