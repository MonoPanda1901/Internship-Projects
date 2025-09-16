
import React from 'react';
import { Icon } from '../components/Icon';

const Contact: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-rose-400 p-8 md:p-12 rounded-2xl shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Column: Contact Info */}
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Contact</h2>
              <p className="text-gray-200 mb-8">
                Have questions or feedback? We'd love to hear from you. Reach out to us through any of the methods below.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-lg">Address</h4>
                  <p className="text-gray-200">Abuja , Nigeria</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg">Phone</h4>
                  <p className="text-gray-200">+234 816 789 0123</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg">E-mail</h4>
                  <p className="text-gray-200">mnemosloci@gmail.com</p>
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <a href="#" className="text-gray-200 hover:text-red-500 transition"><Icon name="twitter" /></a>
                <a href="#" className="text-gray-200 hover:text-red-500 transition"><Icon name="facebook" /></a>
                <a href="#" className="text-gray-200 hover:text-red-500 transition"><Icon name="instagram" /></a>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="bg-white 00 p-6 rounded-3xl border-2 border-black">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-6 ">Message Us</h2>
              <form className="space-y-5">
                <div>
                  <label htmlFor="name" className="sr-only">Your Name</label>
                  <input type="text" id="name" placeholder="Your name" className="w-full px-4 py-3 bg-white border border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 transition focus:border-rose-500" />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Your E-Mail</label>
                  <input type="email" id="email" placeholder="Your e-mail" className="w-full px-4 py-3 bg-white border border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition" />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">Message</label>
                  <textarea id="message" rows={5} placeholder="Message" className="w-full px-4 py-3 bg-white border border-gray-600 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"></textarea>
                </div>
                <button type="submit" className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-800 transition-colors w-full md:w-auto group">
                  Send Message
                  <Icon name="arrowRight" className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;