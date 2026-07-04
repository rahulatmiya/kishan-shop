import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import clinic1 from '../assets/clinic1.png';
import clinic2 from '../assets/clinic2.png';

const About = () => {
  return (
    <div className="pt-20 bg-gray-50 dark:bg-black min-h-screen">
      {/* Header */}
      <section className="bg-primary text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Krishna Opticians</h1>
        <p className="text-xl max-w-2xl mx-auto">Committed to providing the best vision care since our inception.</p>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-300">
              To enhance the quality of life for our community by providing exceptional eye care services, premium products, and unparalleled customer service in a professional and caring environment.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h2>
            <p className="text-gray-600 dark:text-gray-300">
              To be the leading optical care provider in the region, recognized for our state-of-the-art technology, extensive premium eyewear collection, and dedication to visual wellness.
            </p>
          </div>
        </div>
      </section>

      {/* History & Owner */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">A Legacy of Care</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Founded with a passion for helping people see the world clearly, Krishna Opticians brings over 15 years of experience in the optical industry. Our journey began with a simple belief: everyone deserves access to high-quality vision care.
              </p>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Why Choose Us?</h3>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300"><FiCheckCircle className="text-accent"/> Expert Optometrists</li>
                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300"><FiCheckCircle className="text-accent"/> Extensive Collection of Frames</li>
                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300"><FiCheckCircle className="text-accent"/> Precision Lens Cutting</li>
                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300"><FiCheckCircle className="text-accent"/> Exceptional After-Sales Support</li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <img src={clinic1} alt="Clinic 1" className="rounded-xl shadow-lg w-full h-48 object-cover" />
               <img src={clinic2} alt="Clinic 2" className="rounded-xl shadow-lg w-full h-48 object-cover mt-8" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
