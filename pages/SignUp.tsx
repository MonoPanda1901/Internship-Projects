
import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';

const SignUp: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl flex overflow-hidden">
        {/* Left Side: Image */}
        <div className="hidden lg:block w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/techflatlay/800/1200')" }}>
        </div>
        {/* Right Side: Form */}
        <div className="w-full lg:w-1/2 p-8 md:p-12">
          <Link to="/home" className="text-2xl font-bold text-gray-900 tracking-wider mb-8 inline-block">
            Driftly
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900">Create your account</h1>
          <p className="text-gray-500 mt-2 mb-8">Join our community to get started.</p>

          <div className="flex justify-center space-x-4 mb-6">
            <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition"><Icon name="google" className="w-5 h-5" /></button>
            <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition"><Icon name="apple" className="w-5 h-5" /></button>
            <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition"><Icon name="facebook" className="w-5 h-5" /></button>
          </div>

          <div className="flex items-center mb-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm">or</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          
          <form className="space-y-5">
            <div>
              <label htmlFor="fullname" className="sr-only">Full Name</label>
              <input type="text" id="fullname" placeholder="Full name" className="w-full px-4 py-3 bg-gray-100 border border-transparent rounded-lg focus:ring-2 focus:ring-red-500 focus:bg-white transition" />
            </div>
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
            <button type="submit" className="w-full py-3 px-6 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors">
              <Link to="/home" className="w-full py-3 px-6 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors">
                Sign Up
              </Link>
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-8">
            Already have an account? <Link to="/signin" className="font-bold text-red-500 hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;