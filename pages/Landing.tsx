import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { Product } from '../types';
import { Icon } from '../components/Icon';

const LandingProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="flex-shrink-0 w-52 text-center group">
      <div
        className="relative h-64 rounded-full flex items-center justify-center mx-auto"
        style={{ backgroundColor: product.bgColor || '#f1f1f1' }}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-contain p-8 transform group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="mt-4 relative">
        <p className="font-bold text-lg">${product.price.toFixed(2)}</p>
        <button className="mt-2 bg-gray-900 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto hover:bg-gray-700 transition">
          <Icon name="plus" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const Landing: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const featuredProduct = products[0];
    const carouselProducts = products.slice(1, 4);

    const nextSlide = () => {
        // will do this later
    };

    const prevSlide = () => {
        // will do this later
    };

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50 border-2 border-b-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
                <Link to="/" className="text-2xl font-bold text-gray-900 tracking-wider">
                    Dri<span className='text-rose-400'>ftly</span>
                </Link>
                <div className="flex items-center space-x-4">
                    <Link to="/signin" className="text-sm font-medium text-gray-500 hover:text-black transition-colors py-2 px-4 border-2 border-black rounded-lg hover:bg-indigo-600 hover:text-white">
                        Sign In
                    </Link>
                    <Link to="/signup" className="text-sm font-bold bg-gray-900 text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors">
                        Sign Up
                    </Link>
                </div>
            </div>
        </div>
      </header>

      <main className="pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-12">
                {/* Left Content */}
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
                        Unpack <br /> Your Style
                    </h1>
                    <p className="mt-6 max-w-md mx-auto lg:mx-0 text-lg text-gray-600">
                        Our bags are crafted to blend timeless style with everyday functionality, ensuring you're always prepared.
                    </p>
                    <div className="mt-10 flex items-center justify-center lg:justify-start space-x-4">
                        <Link
                            to="/home"
                            className="inline-flex items-center bg-rose-500 text-white font-bold py-3 px-6 rounded-lg text-base hover:bg-indigo-600 transition-all duration-300"
                        >
                            Get Started <Icon name="arrowRight" className="w-4 h-4 ml-2" />
                        </Link>
                        <button className="inline-flex items-center font-bold py-3 px-6 rounded-lg text-base border-2 border-gray-300 hover:bg-gray-100 transition-all duration-300">
                           <Icon name="play" className="w-6 h-6 mr-2" /> Lets Go!
                        </button>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative flex items-center justify-center">
                    <div className="absolute w-full h-4/5 bg-gray-100 rounded-3xl blur-2xl"></div>
                     <img 
                        src={featuredProduct.imageUrl} 
                        alt={featuredProduct.name} 
                        className="relative w-full max-w-lg mx-auto drop-shadow-2xl"
                    />
                </div>
            </section>
            
            {/* Bottom Section */}
            <section className="flex flex-col lg:flex-row items-center justify-between gap-8 mt-12 pb-12">
                {/* Product Carousel */}
                <div className="w-full lg:w-3/5 flex items-center justify-center space-x-4">
                     <button onClick={prevSlide} className="text-gray-400 hover:text-black transition">
                        <Icon name="chevronLeft" className="w-8 h-8" />
                    </button>
                    <div className="flex-1 grid grid-cols-3 gap-4">
                        {carouselProducts.map(product => (
                           <LandingProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <button onClick={nextSlide} className="text-gray-400 hover:text-black transition">
                        <Icon name="chevronRight" className="w-8 h-8" />
                    </button>
                </div>

                {/* Info Block */}
                <div className="w-full lg:w-1/4 text-center lg:text-left">
                    <p className="text-5xl font-bold">$768.00</p>
                    <div className="flex items-center justify-center lg:justify-start space-x-2 my-4">
                        <span className="w-6 h-6 rounded-full bg-purple-400 border-2 border-white"></span>
                        <span className="w-6 h-6 rounded-full bg-green-400 border-2 border-white"></span>
                        <span className="w-6 h-6 rounded-full bg-orange-400 border-2 border-white"></span>
                        <span className="w-6 h-6 rounded-full bg-black border-2 border-white"></span>
                    </div>
                    <p className="font-bold text-xl">4.8/5</p>
                    <p className="text-gray-500">Explore our TrustScore & Customer Reviews</p>
                     <div className="flex items-center justify-center lg:justify-start mt-4 -space-x-2">
                        <img className="w-10 h-10 rounded-full border-2 border-white" src="https://picsum.photos/seed/avatar1/100" alt="avatar"/>
                        <img className="w-10 h-10 rounded-full border-2 border-white" src="https://picsum.photos/seed/avatar2/100" alt="avatar"/>
                        <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-900 text-white flex items-center justify-center text-sm font-bold">2k+</div>
                    </div>
                </div>
            </section>
        </div>
      </main>
    </div>
  );
};

export default Landing;
