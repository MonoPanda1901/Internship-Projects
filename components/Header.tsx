import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Icon } from './Icon';
import { useCart } from '../contexts/CartContext';

const Header: React.FC = () => {
  const { totalItems } = useCart();

  const navLinkClasses = ({ isActive }: { isActive: boolean }): string =>
    `relative text-sm font-medium transition-colors ${
      isActive ? 'text-black font-semibold' : 'text-gray-500 hover:text-black'
    }`;

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-2xl font-bold text-gray-900 tracking-wider">
            Dri<span className = 'text-rose-400'>ftly</span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <NavLink to="/home" className={navLinkClasses}>Home</NavLink>
            <NavLink to="/shop" className={navLinkClasses}>Shop</NavLink>
            <NavLink to="/about" className={navLinkClasses}>About</NavLink>
            <NavLink to="/blog" className={navLinkClasses}>Blog</NavLink>
            <NavLink to="/contact" className={navLinkClasses}>Contact</NavLink>
          </nav>
          <div className="flex items-center space-x-6">
            <Link to="/signin" className="text-sm font-medium text-gray-500 hover:text-black">Login</Link>
            <Link to="/cart" className="relative text-gray-600 hover:text-black transition-colors">
              <Icon name="bag" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;