import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Icon } from './Icon';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link 
      to={`/product/${product.id}`} 
      className="group block bg-rose-400 rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-2"
    >
      <div className="aspect-square w-full overflow-hidden rounded-xl bg-white flex items-center justify-center">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-bold text-gray-900 truncate">
            {product.name}
        </h3>
        <div className="flex items-center mt-2">
            {product.colors.slice(0, 4).map(color => (
                <span key={color.hex} className="block w-4 h-4 rounded-full mr-1 border-2 border-white" style={{ backgroundColor: color.hex }}></span>
            ))}
        </div>
        <div className="flex items-end justify-between mt-3">
          <div>
            <p className="text-sm text-gray-500">Price</p>
            <p className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </p>
          </div>
          <div className="bg-black text-white rounded-full p-2 group-hover:bg-gray-700 transition-colors">
            <Icon name="arrowRight" className="w-5 h-5" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;