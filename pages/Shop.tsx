
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Icon } from '../components/Icon';

const uniqueCategories = [...new Set(products.map(p => p.category))];
const categories = ["All", ...uniqueCategories];

const Shop: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProducts = useMemo(() => {
        if (activeCategory === "All") {
            return products;
        }
        return products.filter(p => p.category === activeCategory);
    }, [activeCategory]);
    
    const featuredProduct = products.find(p => p.category === 'Tech');

    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Page Header */}
                <div className="flex justify-between items-center mb-8">
                    <button className="p-2 rounded-full border border-gray-300 hover:bg-gray-100">
                        <Icon name="arrowLeft" className="w-5 h-5"/>
                    </button>
                    <h1 className="text-xl font-bold">Our Collection</h1>
                    <Link to="/cart" className="p-2 rounded-full border border-gray-300 hover:bg-gray-100">
                        <Icon name="bag" className="w-5 h-5"/>
                    </Link>
                </div>

                {/* Featured Banner */}
                {featuredProduct && (
                    <div className="bg-rose-400 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between mb-12">
                        <div className="md:w-1/2 text-center md:text-left mb-6 md:mb-0">
                            <p className="text-gray-500">Featured Tech</p>
                            <h2 className="text-4xl font-extrabold my-2">{featuredProduct.name}</h2>
                            <p className="text-lg text-gray-700 mb-6">{featuredProduct.category}</p>
                            <Link to={`/product/${featuredProduct.id}`} className="inline-block bg-black text-white font-bold py-3 px-8 rounded-full hover:bg-gray-800 transition-colors">
                                Shop now
                            </Link>
                        </div>
                        <div className="md:w-1/2 flex justify-center">
                            <img src={featuredProduct.imageUrl} alt={featuredProduct.name} className="w-full max-w-sm"/>
                        </div>
                    </div>
                )}

                {/* Category Filter */}
                <div className="flex items-center justify-around space-x-4 mb-10 overflow-x-auto pb-2">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-lg font-bold transition-colors whitespace-nowrap ${
                                activeCategory === category
                                ? 'bg-black text-white'
                                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <main>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Shop;