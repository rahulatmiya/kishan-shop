import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiStar, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import clinic1 from '../assets/clinic1.png';
import clinic2 from '../assets/clinic2.png';

const features = [
  "Computerized Eye Testing",
  "Premium Frames",
  "Contact Lenses",
  "Sunglasses",
  "Kids Collection",
  "Lens Replacement"
];

const faqs = [
  { q: "Do I need an appointment for an eye test?", a: "While walk-ins are welcome, we recommend booking an appointment to avoid waiting." },
  { q: "How long does a computerized eye test take?", a: "A comprehensive eye examination usually takes about 20-30 minutes." },
  { q: "Do you offer contact lens fittings?", a: "Yes, we provide professional contact lens consultation and fitting services." },
  { q: "What premium brands do you carry?", a: "We carry Ray-Ban, Oakley, Vogue, Titan Eye+, Essilor, Zeiss, and many more." },
  { q: "Can I get my old frames fitted with new lenses?", a: "Absolutely! We offer lens replacement services for your favorite frames." },
  { q: "Do you have options for kids?", a: "Yes, we have a wide range of durable and colorful frames specifically designed for kids." },
  { q: "What are Blue Cut glasses?", a: "Blue Cut glasses filter harmful blue light emitted from digital screens, reducing eye strain." },
  { q: "Do you repair broken frames?", a: "Yes, we offer frame repair services depending on the extent of the damage." },
  { q: "How often should I get my eyes checked?", a: "We recommend a comprehensive eye exam at least once a year." },
  { q: "Do you accept insurance?", a: "Please contact our store directly to inquire about specific insurance plans we accept." }
];

const brands = ["Ray-Ban", "Titan Eye+", "Vogue", "Oakley", "Essilor", "Crizal", "Zeiss"];

const FAQItem = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 py-4">
      <button 
        className="flex justify-between items-center w-full text-left font-medium text-lg dark:text-gray-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        {faq.q}
        {isOpen ? <FiChevronUp className="text-primary" /> : <FiChevronDown className="text-gray-500" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-2 text-gray-600 dark:text-gray-400">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-light dark:bg-dark py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                See Better. <br/><span className="text-primary">Live Better.</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Premium Eyewear, Contact Lenses & Professional Eye Care tailored just for you.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/eye-test" className="bg-primary text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl">
                  Book Eye Test
                </Link>
                <a href="tel:08424004423" className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-full font-semibold text-lg hover:bg-blue-50 transition shadow-lg dark:bg-transparent dark:text-white dark:border-white dark:hover:bg-gray-800">
                  Call Now
                </a>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-w-4 aspect-h-3 rounded-2xl overflow-hidden shadow-2xl">
                <img src={clinic1} alt="Professional Optical Store" className="object-cover w-full h-full" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <FiCheckCircle size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">100% Accuracy</p>
                  <p className="text-sm text-gray-500">Computerized Testing</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Premium Services</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-blue-100 text-primary rounded-full flex items-center justify-center mb-6">
                  <FiCheckCircle size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{feature}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Eye Test & Info Section */}
      <section className="py-20 bg-light dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src={clinic2} alt="Eye Testing" className="rounded-2xl shadow-xl" />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">Comprehensive Eye Testing</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                At Krishna Opticians, we use state-of-the-art technology to provide accurate and detailed eye examinations.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                  <FiCheckCircle className="text-accent" size={20} /> Computerized Eye Testing
                </li>
                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                  <FiCheckCircle className="text-accent" size={20} /> Vision & Power Check
                </li>
                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                  <FiCheckCircle className="text-accent" size={20} /> Contact Lens Fitting & Consultation
                </li>
              </ul>
              <Link to="/eye-test" className="text-primary font-semibold hover:underline">Learn more about our testing process &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">What Our Customers Say</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "The staff is extremely helpful, patient, and friendly. They gave me excellent expert advice when choosing my frames. Highly recommend their professional service!",
                name: "Rahul Sharma"
              },
              {
                text: "They have a beautiful and very wide collection of spectacles and sunglasses! The pricing is reasonable, and my order was sorted very quickly and efficiently.",
                name: "Priya Patel"
              },
              {
                text: "I was very impressed with their professionalism and reliable support. Their post-sales service is exceptional, making sure my lenses were perfect.",
                name: "Amit Desai"
              }
            ].map((review, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 relative"
              >
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, j) => <FiStar key={j} className="fill-current" />)}
                </div>
                <p className="text-gray-600 dark:text-gray-300 italic mb-6">"{review.text}"</p>
                <p className="font-semibold text-gray-900 dark:text-white">- {review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-light dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="bg-white dark:bg-black p-6 md:p-8 rounded-2xl shadow-sm">
            {faqs.map((faq, index) => (
              <FAQItem key={index} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Need New Glasses?</h2>
          <p className="text-xl text-blue-100 mb-10">Visit our store for the best deals on premium eyewear or book an appointment online.</p>
          <Link to="/contact" className="bg-white text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-xl inline-block">
            Book Appointment
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
