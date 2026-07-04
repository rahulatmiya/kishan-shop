import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="pt-24 pb-16 bg-white dark:bg-gray-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">Privacy Policy</h1>
        
        <div className="prose prose-blue dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-6">
          <p><strong>Last Updated: July 2026</strong></p>
          
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">1. Introduction</h2>
          <p>Welcome to Krishna Opticians. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>

          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">2. The Data We Collect About You</h2>
          <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
            <li><strong>Contact Data</strong> includes billing address, delivery address, email address, and telephone numbers (specifically for WhatsApp communications).</li>
            <li><strong>Technical Data</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">3. How We Use Your Personal Data</h2>
          <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>To provide eye care services and fulfill your eyewear orders.</li>
            <li>To communicate with you via WhatsApp regarding your appointments, prescription updates, or order status.</li>
            <li>To improve our website, products/services, marketing, and customer relationships.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">4. WhatsApp API Integration</h2>
          <p>We use the official WhatsApp Business API provided by Meta to communicate with you efficiently. By contacting us via WhatsApp, you consent to receive messages regarding your queries, orders, and appointments. We do not spam or share your contact information with third-party marketers. Your communication through WhatsApp is subject to Meta's privacy policies and terms of service.</p>

          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">5. Data Security</h2>
          <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed.</p>

          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">6. Contact Us</h2>
          <p>If you have any questions about this privacy policy or our privacy practices, please contact us at:</p>
          <ul className="list-none space-y-2 mt-4 bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
            <li><strong>Email:</strong> krishnaopticians2017@Gmail.com</li>
            <li><strong>Phone/WhatsApp:</strong> 084240 04423</li>
            <li><strong>Address:</strong> Shop No. 3, Building no 29, Bharat Chs Ltd, Dakshata Housing Society, Chembur West, Tilak Nagar, Kurla, Mumbai, Maharashtra 400089</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
