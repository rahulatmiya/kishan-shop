import React from 'react';

const brands = [
  { name: "Ray-Ban", logo: null },
  { name: "Oakley", logo: null },
  { name: "Vogue", logo: null },
  { name: "Titan Eye+", logo: null },
  { name: "Essilor", logo: null },
  { name: "Zeiss", logo: null },
];

const Brands = () => {
  return (
    <div className="pt-20 bg-gray-50 dark:bg-black min-h-screen">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Premium Brands</h1>
        <p className="text-lg">We partner with the world's leading eyewear brands.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {brands.map((brand, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex items-center justify-center h-40 border border-gray-100 dark:border-gray-800 group hover:-translate-y-2 cursor-pointer">
              {brand.logo ? (
                 <img src={brand.logo} alt={brand.name} className="max-h-16 max-w-[80%] object-contain opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0" />
              ) : (
                <h3 className="text-2xl font-bold text-gray-500 group-hover:text-primary transition-colors">{brand.name}</h3>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Brands;
