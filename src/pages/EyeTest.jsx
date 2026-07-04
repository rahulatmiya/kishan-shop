import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import clinic2 from '../assets/clinic2.png';

const EyeTest = () => {
  return (
    <div className="pt-20 bg-gray-50 dark:bg-black min-h-screen">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Book an Eye Test</h1>
        <p className="text-lg">Experience accurate and comprehensive eye testing.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Advanced Computerized Testing</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
              We utilize cutting-edge technology to ensure the most accurate prescription. Our eye examination includes:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <FiCheckCircle className="text-accent" size={20} /> Autorefractor reading for baseline prescription
              </li>
              <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <FiCheckCircle className="text-accent" size={20} /> Visual acuity test (reading the chart)
              </li>
              <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <FiCheckCircle className="text-accent" size={20} /> Refraction assessment to fine-tune power
              </li>
              <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <FiCheckCircle className="text-accent" size={20} /> Eye health screening and consultation
              </li>
            </ul>
            <div className="bg-blue-50 dark:bg-gray-900 p-6 rounded-xl border border-blue-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Ready to see clearly?</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">It takes only 20 minutes for a complete checkup.</p>
              <Link to="/contact" className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">
                Schedule Appointment
              </Link>
            </div>
          </div>
          <div>
            <img src={clinic2} alt="Eye Test Equipment" className="rounded-2xl shadow-xl w-full h-[500px] object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EyeTest;
