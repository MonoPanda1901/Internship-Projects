
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { Icon } from '../components/Icon';
import { useCart } from '../contexts/CartContext';

const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const product = products.find(p => p.id === parseInt(id || ''));
    
    const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
    const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
    const [notification, setNotification] = useState('');

    if (!product) {
        return <div className="text-center py-20">Product not found.</div>;
    }
    
    const handleAddToCart = () => {
        addToCart(product, 1); // Add 1 item
        setNotification(`${product.name} added to cart!`);
        setTimeout(() => setNotification(''), 3000);
    };

    return (
        <div className="bg-white min-h-screen">
            {notification && (
                <div className="fixed top-24 right-5 bg-black text-white py-2 px-4 rounded-lg shadow-lg z-50 animate-fade-in-out">
                    {notification}
                </div>
            )}
             <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Page Header */}
                <div className="flex justify-between items-center mb-4">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full border border-gray-300 hover:bg-gray-100">
                        <Icon name="arrowLeft" className="w-5 h-5"/>
                    </button>
                    <h1 className="text-xl font-bold truncate max-w-xs sm:max-w-md md:max-w-lg">{product.name}</h1>
                    <Link to="/cart" className="p-2 rounded-full border border-gray-300 hover:bg-gray-100">
                        <Icon name="bag" className="w-5 h-5"/>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Image */}
                    <div className="relative flex items-center justify-center p-8 bg-gray-100 rounded-2xl">
                        <img src={product.imageUrl} alt={product.name} className="relative w-full h-auto object-contain drop-shadow-xl"/>
                    </div>

                    {/* Details */}
                    <div className="flex flex-col h-full justify-between">
                        <div>
                            {/* Size Selector */}
                            {product.sizes && product.sizes.length > 0 && (
                                <>
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-lg font-semibold">Size</h2>
                                    </div>
                                    <div className="grid grid-cols-5 gap-3 mb-8">
                                        {product.sizes.map(size => (
                                            <button 
                                                key={size}
                                                onClick={() => setSelectedSize(size)}
                                                className={`p-3 border rounded-lg text-center font-semibold transition-colors ${
                                                    selectedSize === size ? 'bg-black text-white border-black' : 'border-gray-300 hover:border-black'
                                                }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                            {/* Price */}
                            <div className="flex flex-col gap-2 mb-4">
                                <h2 className="text-lg font-semibold">Description</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    {product.description || "No description available for this product."}
                                </p>
                            </div>
                             {/* Color Selector */}
                             {product.colors && product.colors.length > 0 && (
                                <>
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-lg font-semibold">Color</h2>
                                        <button className="p-2 rounded-full hover:bg-gray-100">
                                            <Icon name="heart" className="w-6 h-6"/>
                                        </button>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        {product.colors.map(color => (
                                            <button
                                                key={color.name}
                                                onClick={() => setSelectedColor(color)}
                                                className={`w-8 h-8 rounded-full border-2 transition ${
                                                    selectedColor?.hex === color.hex ? 'border-black' : 'border-transparent'
                                                }`}
                                            >
                                                <span className="block w-full h-full rounded-full border-2 border-white" style={{ backgroundColor: color.hex }}></span>
                                            </button>
                                        ))}
                                    </div>
                                </>
                             )}
                        </div>

                        {/* Action Bar */}
                        <div className="mt-12">
                           <div className="flex items-center justify-between bg-gray-900 text-white rounded-full p-2">
                                <div>
                                    <span className="text-sm text-gray-400 ml-4">Price</span>
                                    <p className="font-bold text-xl ml-4">${product.price.toFixed(2)}</p>
                                </div>
                                <button onClick={handleAddToCart} className="bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-colors flex items-center">
                                    Add to cart <Icon name="arrowRight" className="w-5 h-5 ml-2"/>
                                </button>
                           </div>
                        </div>
                    </div>
                </div>
             </div>
        </div>
    );
}

export default ProductDetail;