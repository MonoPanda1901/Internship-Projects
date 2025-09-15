
import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';

const SignIn: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl flex overflow-hidden">
        {/* Left Side: Form */}
        <div className="w-full lg:w-1/2 p-8 md:p-12">
          <Link to="/home" className="text-2xl font-bold text-gray-900 tracking-wider mb-8 inline-block">
            Driftly
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900">Welcome back</h1>
          <p className="text-gray-500 mt-2 mb-8">Sign in to continue your journey.</p>
          
          <form className="space-y-5">
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input type="email" id="email" placeholder="Email" className="w-full px-4 py-3 bg-gray-100 border border-transparent rounded-lg focus:ring-2 focus:ring-red-500 focus:bg-white transition" />
            </div>
            <div className="relative">
              <label htmlFor="password" className="sr-only">Password</label>
              <input type="password" id="password" placeholder="Password" className="w-full px-4 py-3 bg-gray-100 border border-transparent rounded-lg focus:ring-2 focus:ring-red-500 focus:bg-white transition" />
              <button type="button" className="absolute inset-y-0 right-0 px-4 text-gray-500">
                <Icon name="eye" className="w-5 h-5" />
              </button>
            </div>
            link
            <button type="submit" className="w-full py-3 px-6 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors">
              <Link to="/home" className="w-full py-3 px-6 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors">
                Sign In
              </Link>
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm">or</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          
          <div className="flex justify-center space-x-4">
            <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition"><Icon name="google" className="w-5 h-5" /></button>
            <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition"><Icon name="apple" className="w-5 h-5" /></button>
            <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition"><Icon name="facebook" className="w-5 h-5" /></button>
          </div>

          <p className="text-center text-sm text-gray-600 mt-8">
            Don't have an account? <Link to="/signup" className="font-bold text-red-500 hover:underline">Sign up</Link>
          </p>
        </div>
        {/* Right Side: Image */}
        <div className="hidden lg:block w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/interior/800/1200')" }}>
        </div>
      </div>
    </div>
  );
};

export default SignIn;