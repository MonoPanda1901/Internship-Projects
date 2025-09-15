import { Product } from '../types';
import image1 from '../src/assets/Images/It makes ice cream, sorbet, froyo, and other….jpeg';
import image2 from '../src/assets/Images/Partly Cloudy – A Concept Smart Desk Clock  Tools….jpeg';
import image3 from '../src/assets/Images/SEASONS GREETINGS IS RIGHT AROUND THE CORNER! Why….jpeg';
import image4 from '../src/assets/Images/_Discover the best electronics and must-have tech….jpeg';
import smartwatchimage from '../src/assets/Images/SmartWatch.jpeg';
import hoverboard from '../src/assets/Images/HoverBoard.jpeg'
import portfolioimage from '../src/assets/Images/portfolioimage.jpeg'
import duffleimage from '../src/assets/Images/duffleimage.jpeg'
import shoulderbagimage from '../src/assets/Images/shoulderbagimage.jpeg.jpeg'
import smarthomehubimage from '../src/assets/images/SmartHomeHubImage.jpeg'
import gamingmouseimage from '../src/assets/Images/gamingmouse.jpeg'
import keyboardimage from '../src/assets/Images/keyboardimage.jpeg'
import headphonesimage from '../src/assets/Images/headphonesimage.jpeg'
import laptopimage from '../src/assets/Images/laptopimage.jpeg'
import lenovoimage from '../src/assets/Images/lenonvo.jpeg'


export const products: Product[] = [
  {
    id: 1,
    name: 'Portfolio Satchel',
    category: 'Backpacks',
    price: 180.00,
    imageUrl: portfolioimage,
    images: [portfolioimage],
    rating: 5,
    description: 'A versatile and durable backpack for everyday use, with smart organization for your tech and essentials.',
    specs: [{ key: 'Material', value: 'Weatherproof 400D nylon canvas' }, { key: 'Capacity', value: '20L' }],
    sizes: [],
    colors: [
      { name: 'Ash', hex: '#E0E0E0' },
      { name: 'Midnight', hex: '#191970' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    bgColor: '#f1f1f1'
  },
  {
    id: 2,
    name: 'Travel Duffelpack',
    category: 'Backpacks',
    price: 220.00,
    imageUrl: duffleimage,
    images: [duffleimage],
    rating: 5,
    description: 'The ultimate travel bag, combining the comfort of a backpack with the convenience of a duffel.',
    specs: [{ key: 'Material', value: 'Weatherproof 600D nylon canvas' }, { key: 'Capacity', value: '45L' }],
    sizes: [],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Sage', hex: '#9CAF88' },
    ],
    bgColor: '#e8f3f3'
  },
  {
    id: 3,
    name: 'Shoulder Bag',
    category: 'Backpacks',
    price: 120.00,
    imageUrl: shoulderbagimage,
    images: [shoulderbagimage],
    rating: 4,
    description: 'A sleek, minimalist backpack designed for the modern professional on the move.',
    specs: [{ key: 'Material', value: 'Recycled polyester' }, { key: 'Capacity', value: '15L' }],
    sizes: [],
    colors: [
      { name: 'Mustard', hex: '#FFDB58' },
      { name: 'Red', hex: '#D22B2B' },
      { name: 'Black', hex: '#000000' },
    ],
    bgColor: '#fef6e3'
  },
  {
    id: 4,
    name: 'HoverBoards',
    category: 'Tech',
    price: 320.00,
    imageUrl: hoverboard,
    images: [hoverboard],
    rating: 5,
    description: 'Experience the future of personal transport with this high-performance hoverboard, offering smooth rides and intuitive control.',
    specs: [{ key: 'Max Speed', value: '10 mph' }, { key: 'Battery Life', value: '6 hours' }, { key: 'Weight Capacity', value: '220 lbs' }],
    sizes: [],
    colors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Olive Green', hex: '#000000' },
    ],
    bgColor: '#f0e8f3'
  },
  {
    id: 5,
    name: 'SmartWatch Pro',
    category: 'Tech',
    price: 299.99,
    imageUrl: smartwatchimage, // Changed to a more specific name
    images: [smartwatchimage],
    rating: 4,
    description: 'A feature-rich smartwatch with advanced health tracking, smart notifications, and a vibrant display.',
    specs: [{ key: 'Display', value: 'AMOLED' }, { key: 'Battery', value: '7 days' }, { key: 'Water Resistance', value: '5 ATM' }],
    sizes: [],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Silver', hex: '#C0C0C0' },
    ],
    bgColor: '#e6e6fa'
  },
  // New additions below:
  {
    id: 6,
    name: 'Noise-Cancelling Headphones',
    category: 'Audio', // Changed from Headphones to Audio for consistency with categoryItems
    price: 249.00,
    imageUrl: headphonesimage,
    images: [headphonesimage],
    rating: 5,
    description: 'Immerse yourself in pure sound with industry-leading noise cancellation and exceptional comfort.',
    specs: [{ key: 'Connectivity', value: 'Bluetooth 5.0' }, { key: 'Battery Life', value: '30 hours' }, { key: 'Features', value: 'Active Noise Cancellation' }],
    sizes: [],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Silver', hex: '#C0C0C0' },
      { name: 'Rose Gold', hex: '#B76E79' },
    ],
    bgColor: '#f8f8f8'
  },
  {
    id: 7,
    name: 'Lenovo X1',
    category: 'Laptops',
    price: 1299.00,
    imageUrl: lenovoimage,
    images: [lenovoimage],
    rating: 4,
    description: 'A powerful yet sleek ultrabook, perfect for productivity on the go with a stunning display and long battery life.',
    specs: [{ key: 'Processor', value: 'Intel i7' }, { key: 'RAM', value: '16GB' }, { key: 'Storage', value: '512GB SSD' }, { key: 'Display', value: '14" QHD' }],
    sizes: [ ],
    colors: [
      { name: 'Space Gray', hex: '#71797E' },
      { name: 'Platinum Silver', hex: '#E5E4E2' },
    ],
    bgColor: '#f0f4f7'
  },
  {
    id: 8,
    name: 'Mechanical Gaming Keyboard',
    category: 'Gaming', // New category
    price: 159.99,
    imageUrl: keyboardimage,
    images: [keyboardimage],
    rating: 5,
    description: 'Gain the competitive edge with a responsive mechanical keyboard, customizable RGB lighting, and durable switches.',
    specs: [{ key: 'Switch Type', value: 'Cherry MX Red' }, { key: 'Backlight', value: 'RGB' }, { key: 'Connectivity', value: 'Wired USB-C' }],
    sizes: [],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    bgColor: '#f5f5f5'
  },
  {
    id: 9,
    name: 'Ergonomic Gaming Mouse',
    category: 'Gaming', // New category
    price: 79.99,
    imageUrl: gamingmouseimage,
    images: [gamingmouseimage],
    rating: 4,
    description: 'Precision and comfort for endless gaming sessions, featuring customizable DPI and programmable buttons.',
    specs: [{ key: 'Sensor', value: 'Optical (20,000 DPI)' }, { key: 'Buttons', value: '8 Programmable' }, { key: 'Connectivity', value: 'Wireless (2.4GHz)' }],
    sizes: [],
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Red', hex: '#FF0000' },
    ],
    bgColor: '#fcfcfc'
  },
  {
    id: 10,
    name: 'Smart Home Hub',
    category: 'Home Essentials',
    price: 199.00,
    imageUrl: smarthomehubimage,
    images: [smarthomehubimage],
    rating: 4,
    description: 'Centralize your smart home devices with this intuitive hub, offering voice control and seamless automation.',
    specs: [{ key: 'Connectivity', value: 'Wi-Fi, Zigbee, Z-Wave' }, { key: 'Voice Assistant', value: 'Google Assistant, Alexa' }],
    sizes: [],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    bgColor: '#eff7ff'
  },
];
