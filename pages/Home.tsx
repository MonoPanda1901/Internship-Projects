
import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import techImage from '../src/assets/Images/SmartWatch.jpeg';
import creativeImage from '../src/assets/Images/ipad aesthetics.jpeg';
import homeImage from '../src/assets/Images/It makes ice cream, sorbet, froyo, and other….jpeg';
import hoverboard from '../src/assets/Images/HoverBoard.jpeg'
import bookimage from '../src/assets/Images/bookimage.jpeg'
import fitimage from '../src/assets/Images/fitimage.jpeg'
import outdoorImage from '../src/assets/Images/parkimage.jpeg'
import fashionImage from '../src/assets/Images/FashionImage.jpeg'
import gamingimage from '../src/assets/Images/gamingimage.jpeg'
import PetImage from '../src/assets/Images/PetImage.jpeg'
import DiyImage from '../src/assets/Images/DiyImage.jpeg'


const categoryItems = [
    { title: 'Latest in Tech', subtitle: 'Gadgets & Gear', color: 'bg-gray-800', textColor: 'text-white', image: techImage, link: '/shop' },
    { title: 'Creative Corner', subtitle: 'Art Supplies', color: 'bg-yellow-300', textColor: 'text-black', image: creativeImage, link: '/shop' },
    { title: 'Home Essentials', subtitle: 'Stylish Decor', color: 'bg-blue-200', textColor: 'text-black', image: homeImage, link: '/shop' },
    { title: 'Laptops', subtitle: 'Computers', color: 'bg-green-200', textColor: 'text-black', image: homeImage, link: '/shop' },
    { title: 'Headphones', subtitle: 'Audio', color: 'bg-purple-200', textColor: 'text-black', image: techImage, link: '/shop' },
    // New additions below:
    { title: 'Fashion Forward', subtitle: 'Apparel & Accessories', color: 'bg-pink-300', textColor: 'text-black', image: fashionImage, link: '/shop' },
    { title: 'Gaming Zone', subtitle: 'Consoles & Peripherals', color: 'bg-red-700', textColor: 'text-white', image: gamingimage, link: '/shop' },
    { title: 'Fitness & Wellness', subtitle: 'Gear & Supplements', color: 'bg-green-500', textColor: 'text-white', image: fitimage, link: '/shop' },
    { title: 'Outdoor Adventures', subtitle: 'Camping & Hiking', color: 'bg-blue-600', textColor: 'text-white', image: outdoorImage, link: '/shop' },
    { title: 'Books & Literature', subtitle: 'Reads for Every Mood', color: 'bg-yellow-100', textColor: 'text-black', image: bookimage, link: '/shop' },
    { title: 'Kids & Baby', subtitle: 'Toys & Essentials', color: 'bg-indigo-300', textColor: 'text-white', image: PetImage, link: '/shop' },
    { title: 'Automotive', subtitle: 'Parts & Accessories', color: 'bg-gray-600', textColor: 'text-white', image: techImage, link: '/shop' },
    { title: 'Pet Supplies', subtitle: 'For Your Furry Friends', color: 'bg-orange-200', textColor: 'text-black', image: homeImage, link: '/shop' },
    { title: 'Musical Instruments', subtitle: 'Play Your Heart Out', color: 'bg-red-400', textColor: 'text-white', image: homeImage, link: '/shop' },
    { title: 'DIY & Tools', subtitle: 'Build & Create', color: 'bg-rose-400', textColor: 'text-white', image: DiyImage, link: '/shop' }
];

const featureItems = [
    { icon: 'shipping', title: 'Free Shipping', subtitle: 'Free shipping on all order' },
    { icon: 'money', title: 'Money Guarantee', subtitle: '30 day money back' },
    { icon: 'support', title: 'Online Support 24/7', subtitle: 'Technical support 24/7' },
    { icon: 'payment', title: 'Secure Payment', subtitle: 'All cards accepted' },
];


const Home: React.FC = () => {
    const heroProduct = products.find(p => p.category === 'Tech');
    const saleProduct = products.find(p => p.category === 'Apparel');

    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <section className="relative my-12 flex items-center bg-slate-200 rounded-3xl overflow-hidden min-h-[500px]">
                    <div className="w-full lg:w-1/2 p-8 lg:p-16 z-10">
                        <h3 className="text-gray-500 font-medium">Driftly Collection</h3>
                        <h1 className="text-5xl md:text-7xl font-extrabold my-4 leading-tight">DISCOVER <span className="block text-gray-400">YOUR FIND</span></h1>
                        <p className="mt-4 text-lg text-gray-600 max-w-md">A curated selection of goods for the modern individual. Quality, design, and style, delivered to your door.</p>
                        <Link to="/shop" className="mt-6 inline-block bg-red-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-red-600 transition-all duration-300">
                            Shop All
                        </Link>
                    </div>
                    {heroProduct && (
                        <div className="hidden lg:block w-1/2 h-full absolute right-0 top-0">
                            <img src={heroProduct.imageUrl} alt={heroProduct.name} className="w-full h-full object-contain p-8" />
                        </div>
                    )}
                </section>

                {/* Category Grid */}
                <section className="my-20">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {categoryItems.map((item, index) => (
                            <Link to={item.link} key={index} className={`relative p-8 rounded-3xl overflow-hidden ${item.color} ${item.textColor} ${index === 0 ? 'md:col-span-2' : 'md:col-span-1'} group`}>
                                <h3 className="font-medium text-lg">{item.title}</h3>
                                <h2 className="font-extrabold text-3xl my-2">{item.subtitle}</h2>
                                <span className="mt-4 font-semibold border-b-2 border-current pb-1 inline-block">Browse</span>
                                <img src={item.image} alt={item.subtitle} className="absolute -right-8 -bottom-8 w-40 h-40 object-contain transform group-hover:scale-110 transition-transform duration-300 rounded-xl"/>
                            </Link>
                        ))}
                    </div>
                </section>

                 {/* Features Section */}
                <section className="my-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featureItems.map(item => (
                        <div key={item.title} className="flex items-center space-x-4">
                            <div className="text-red-500">
                                <Icon name={item.icon} className="w-10 h-10" />
                            </div>
                            <div>
                                <h4 className="font-semibold">{item.title}</h4>
                                <p className="text-sm text-gray-500">{item.subtitle}</p>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Sale Banner */}
                {saleProduct && (
                    <section className="my-20 bg-red-500 rounded-3xl text-white flex flex-col md:flex-row items-center p-8 lg:p-0">
                        <div className="w-full md:w-1/2 lg:pl-16 text-center md:text-left">
                            <p className="font-semibold">30% OFF</p>
                            <h2 className="text-5xl lg:text-6xl font-extrabold my-4 leading-tight">APPAREL<br />SALE</h2>
                            <p className="text-lg">For a limited time</p>
                        </div>
                        <div className="w-full md:w-1/2 flex justify-center md:justify-end my-8 md:my-0">
                            <img src={saleProduct.imageUrl} alt="Sale" className="object-contain max-h-[300px] md:-mr-8"/>
                        </div>
                        <div className="w-full md:w-1/2 lg:pl-16 text-center md:text-left">
                            <p className="font-semibold">{saleProduct.name}</p>
                            <h2 className="text-4xl font-extrabold my-4">Style Refresh</h2>
                            <p>Update your wardrobe with our latest collection of minimalist apparel.</p>
                            <Link to={`/product/${saleProduct.id}`} className="mt-6 inline-block bg-white text-red-500 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-all duration-300">
                                Shop Now
                            </Link>
                        </div>
                    </section>
                )}
                
                {/* Best Seller Products */}
                <section className="my-20">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-extrabold">Featured Products</h2>
                        <p className="text-gray-500 mt-2">Check out some of our favorite items</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.slice(0, 4).map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Home;