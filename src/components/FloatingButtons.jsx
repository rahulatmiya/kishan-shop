import React from 'react';
import { FiPhoneCall, FiMapPin, FiCalendar } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      <a href="https://wa.me/918424004423" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all group relative">
        <FaWhatsapp size={24} />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">WhatsApp</span>
      </a>
      <a href="tel:08424004423" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 hover:scale-110 transition-all group relative">
        <FiPhoneCall size={24} />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Call Us</span>
      </a>
      <a href="/contact" className="bg-primary text-white p-3 rounded-full shadow-lg hover:bg-blue-800 hover:scale-110 transition-all group relative">
        <FiCalendar size={24} />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Book Appointment</span>
      </a>
      <a href="https://www.google.com/maps/search/?api=1&query=Krishna+Opticians,+Shop+No.+3,+Building+no+29,+Bharat+Chs+Ltd,+Dakshata+Housing+Society,+Chembur+West,+Tilak+Nagar,+Kurla,+Mumbai,+Maharashtra+400089" target="_blank" rel="noopener noreferrer" className="bg-red-500 text-white p-3 rounded-full shadow-lg hover:bg-red-600 hover:scale-110 transition-all group relative">
        <FiMapPin size={24} />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Google Maps</span>
      </a>
    </div>
  );
};

export default FloatingButtons;
