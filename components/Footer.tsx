
import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Driftly</h3>
            <p className="text-gray-600 text-sm">A curated collection of design, tech, and style.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-sm text-gray-600 hover:text-red-500 transition">About Us</Link></li>
              <li><Link to="/shop" className="text-sm text-gray-600 hover:text-red-500 transition">Shop</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-600 hover:text-red-500 transition">Contact</Link></li>
              <li><Link to="/blog" className="text-sm text-gray-600 hover:text-red-500 transition">Blog</Link></li>
              <li><Link to="/docs" className="text-sm text-gray-600 hover:text-red-500 transition">Docs</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-500 transition">FAQ</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-500 transition">Shipping & Returns</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-500 transition">Warranty</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-red-500 transition"><Icon name="twitter" /></a>
              <a href="#" className="text-gray-500 hover:text-red-500 transition"><Icon name="facebook" /></a>
              <a href="#" className="text-gray-500 hover:text-red-500 transition"><Icon name="instagram" /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Driftly. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;