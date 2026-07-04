import React from 'react';
import { FiEye, FiSettings, FiTool, FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const servicesList = [
  { title: "Computerized Eye Testing", desc: "State-of-the-art vision checking with high precision.", icon: <FiEye /> },
  { title: "Frame Selection", desc: "Expert advice to find the perfect frame for your face shape.", icon: <FiCheckCircle /> },
  { title: "Lens Fitting", desc: "Precision cutting and fitting of lenses to your chosen frame.", icon: <FiSettings /> },
  { title: "Contact Lens Consultation", desc: "Professional fitting and training for new contact lens users.", icon: <FiEye /> },
  { title: "Lens Replacement", desc: "Upgrade your old frames with new, scratch-resistant lenses.", icon: <FiSettings /> },
  { title: "Frame Repair & Cleaning", desc: "Fixing bent frames, replacing screws, and ultrasonic cleaning.", icon: <FiTool /> },
];

const Services = () => {
  return (
    <div className="pt-20 bg-gray-50 dark:bg-black min-h-screen">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Our Services</h1>
        <p className="text-lg">Comprehensive eye care solutions for you and your family.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-lg transition">
              <div className="text-primary text-4xl mb-4 bg-blue-50 dark:bg-gray-800 w-16 h-16 flex items-center justify-center rounded-xl">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 dark:bg-gray-900 rounded-3xl p-10 text-center border border-blue-100 dark:border-gray-800">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Experience the Best Eye Care</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Book an appointment today with our experts and ensure your vision is in the best hands.
          </p>
          <Link to="/contact" className="bg-primary text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-blue-700 transition shadow-lg inline-block">
            Book an Appointment
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
