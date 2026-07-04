import React, { useState } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';
import prod1 from '../assets/prod1.png';
import prod2 from '../assets/prod2.png';
import prod3 from '../assets/prod3.png';
import prod4 from '../assets/prod4.png';
import prod5 from '../assets/prod5.png';
import prod6 from '../assets/prod6.png';

const categories = ["All", "Men", "Women", "Kids", "Sports", "Reading Glasses", "Computer Glasses", "Luxury"];

const products = [
  { id: 1, name: "Classic Aviator", price: "₹1,200", category: "Men", img: prod1 },
  { id: 2, name: "Cat Eye Chic", price: "₹1,450", category: "Women", img: prod2 },
  { id: 3, name: "Blue Block Pro", price: "₹850", category: "Computer Glasses", img: prod3 },
  { id: 4, name: "Sport Shield", price: "₹1,600", category: "Sports", img: prod4 },
  { id: 5, name: "Luxury Gold Trim", price: "₹2,990", category: "Luxury", img: prod5 },
  { id: 6, name: "Kids Flex", price: "₹650", category: "Kids", img: prod6 },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-20 bg-gray-50 dark:bg-black min-h-screen">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Our Premium Collection</h1>
        <p className="text-lg">Discover the perfect frame for your style and vision needs.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div className="flex overflow-x-auto w-full md:w-auto gap-2 pb-2 hide-scrollbar">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition ${
                  activeCategory === cat 
                    ? 'bg-primary text-white' 
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl transition overflow-hidden group">
              <div className="h-64 overflow-hidden bg-gray-200">
                <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-6">
                <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-2">{product.category}</p>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{product.name}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">{product.price}</span>
                  <button className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-full font-medium hover:bg-primary dark:hover:bg-primary transition">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
