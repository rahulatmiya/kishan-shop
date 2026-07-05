import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-3xl">👓</span> Krishna Opticians
            </h3>
            <p className="text-sm leading-relaxed mb-6">
              Providing premium eyewear, contact lenses, and professional eye care services. See better, live better with our state-of-the-art vision solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors"><FiFacebook size={24} /></a>
              <a href="#" className="hover:text-primary transition-colors"><FiInstagram size={24} /></a>
              <a href="#" className="hover:text-primary transition-colors"><FiTwitter size={24} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/brands" className="hover:text-primary transition-colors">Premium Brands</Link></li>
              <li><Link to="/eye-test" className="hover:text-primary transition-colors">Book Eye Test</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-1 text-primary flex-shrink-0" size={20} />
                <span>Shop No. 3, Building no 29, Bharat Chs Ltd, Dakshata Housing Society, Chembur West, Tilak Nagar, Kurla, Mumbai, Maharashtra 400089</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-primary flex-shrink-0" size={20} />
                <span>084240 04423</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-primary flex-shrink-0" size={20} />
                <span>krishnaopticians2017@Gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Business Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between border-b border-gray-700 pb-2">
                <span>Mon - Sun:</span>
                <span className="text-white">10:30 AM - 9:30 PM</span>
              </li>
              <li className="flex justify-between pb-2 text-primary font-medium">
                <span>Open 7 Days a Week</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Krishna Opticians. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
