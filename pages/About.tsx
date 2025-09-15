
import React from 'react';
const About: React.FC = () => {
    return (
        <div className="bg-white py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-extrabold text-gray-900">About Driftly</h1>
                    <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
                        We believe in the power of well-designed, quality goods. Our mission is to bring you a curated collection of products that enhance your life.
                    </p>
                </div>
                <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
                    <div className="lg:w-1/2">
                        <img src="https://picsum.photos/seed/studio/800/600" alt="Our Studio" className="rounded-2xl shadow-xl"/>
                    </div>
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl font-bold mb-4">Our Story</h2>
                        <p className="text-gray-600 mb-4">
                            Founded in 2024, Driftly started with a simple idea: to create a single destination for thoughtfully designed products across tech, home, and style. We grew tired of the endless scroll and the overwhelming choices offered by giant marketplaces. We wanted to build a place where every item is chosen with care.
                        </p>
                        <p className="text-gray-600">
                            Our team of curators and enthusiasts obsess over quality, functionality, and aesthetics to bring you a collection of items we love and believe in. From the perfect desk accessory to a piece of art that completes your room, we're here to help you discover your next find.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;