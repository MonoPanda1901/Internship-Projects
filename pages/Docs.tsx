
import React from 'react';

const Docs: React.FC = () => {
    return (
        <div className="bg-white py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-5xl font-extrabold text-gray-900 mb-6">Driftly Project Documentation</h1>
                    <p className="text-xl text-gray-600 mb-12">
                        Welcome to the documentation for the Driftly e-commerce application. This guide provides an overview of the project structure, future improvements, and instructions on how to make it a full-stack application with Supabase.
                    </p>

                    {/* Project Structure */}
                    <section className="mb-12">
                        <h2 className="text-3xl font-bold mb-4 border-b pb-2">Project Structure</h2>
                        <p className="mb-4">The project is organized into several directories to maintain a clean and scalable codebase:</p>
                        <ul className="list-disc list-inside space-y-2 bg-gray-50 p-6 rounded-lg">
                            <li><strong>`components/`</strong>: Contains reusable React components like `Header`, `Footer`, and `ProductCard`.</li>
                            <li><strong>`contexts/`</strong>: Holds React Context providers. Currently, `CartContext.tsx` manages the global state for the shopping cart.</li>
                            <li><strong>`data/`</strong>: Includes mock data files (`products.ts`, `blogPosts.ts`) that are used throughout the application.</li>
                            <li><strong>`pages/`</strong>: Each file in this directory represents a route/page in the application (e.g., `Home.tsx`, `Shop.tsx`, `ProductDetail.tsx`).</li>
                            <li><strong>`types.ts`</strong>: Defines shared TypeScript interfaces for data structures like `Product` and `BlogPost`.</li>
                            <li><strong>`App.tsx`</strong>: The main application component that sets up routing.</li>
                            <li><strong>`index.tsx`</strong>: The entry point of the React application.</li>
                        </ul>
                    </section>

                    {/* Making it Full-Stack with Supabase */}
                    <section className="mb-12">
                        <h2 className="text-3xl font-bold mb-4 border-b pb-2">Going Full-Stack with Supabase</h2>
                        <p className="mb-4">Supabase is an excellent open-source Firebase alternative that provides a PostgreSQL database, authentication, storage, and auto-generated APIs. Here’s a roadmap to integrate it:</p>
                        
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-semibold mb-2">1. Set Up Supabase Project</h3>
                                <p>First, create a new project on the <a href="https://supabase.com/" target="_blank" rel="noopener noreferrer" className="text-red-500 hover:underline">Supabase website</a>. Once your project is ready, you will get a Project URL and an `anon` key. Store these in a `.env` file in your project root.</p>
                            </div>
                            
                            <div>
                                <h3 className="text-2xl font-semibold mb-2">2. Create Database Tables</h3>
                                <p className="mb-2">Using the Supabase table editor, create tables for your data:</p>
                                <ul className="list-disc list-inside space-y-2 bg-gray-50 p-6 rounded-lg">
                                    <li>A `products` table to replace `data/products.ts`.</li>
                                    <li>A `users` table for authentication (Supabase can handle this automatically).</li>
                                    <li>An `orders` table to store customer order history.</li>
                                    <li>A `blog_posts` table to replace `data/blogPosts.ts`.</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-2xl font-semibold mb-2">3. Implement User Authentication</h3>
                                <p className="mb-2">Replace the mock sign-in/sign-up forms with Supabase's authentication methods. The `supabase-js` library makes this easy:</p>
                                <ul className="list-disc list-inside space-y-2 bg-gray-50 p-6 rounded-lg">
                                    <li>Use `supabase.auth.signUp()` in `SignUp.tsx`.</li>
                                    <li>Use `supabase.auth.signInWithPassword()` in `SignIn.tsx`.</li>
                                    <li>Implement social logins (Google, etc.) which are also supported by Supabase.</li>
                                    <li>Wrap your app in an Auth provider to manage user sessions globally.</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-2xl font-semibold mb-2">4. Fetch Data from Supabase</h3>
                                <p>Replace the static imports from the `data/` directory with API calls to your Supabase database. For example, in `Shop.tsx`, you would fetch products using `supabase.from('products').select('*')` inside a `useEffect` hook.</p>
                            </div>

                             <div>
                                <h3 className="text-2xl font-semibold mb-2">5. Handle Carts and Orders</h3>
                                <p>User carts can be stored in the database, allowing them to persist across sessions and devices. When a user checks out, you would create a new entry in the `orders` table and an associated `order_items` table.</p>
                            </div>
                        </div>
                    </section>

                    {/* Future Improvements */}
                    <section>
                        <h2 className="text-3xl font-bold mb-4 border-b pb-2">Future Improvements Roadmap</h2>
                        <p className="mb-4">Once the application is connected to a backend, here are some features that can be added to enhance the user experience:</p>
                        <ul className="list-disc list-inside space-y-3 bg-gray-50 p-6 rounded-lg">
                            <li><strong>User Profiles:</strong> Create a dashboard where users can view their order history, manage addresses, and update their account details.</li>
                            <li><strong>Search Functionality:</strong> Implement a site-wide search bar that queries the product database.</li>
                            <li><strong>Product Reviews & Ratings:</strong> Allow authenticated users to leave reviews and ratings on product pages.</li>
                            <li><strong>Admin Dashboard:</strong> A separate interface for administrators to add/edit products, manage orders, and view site analytics.</li>
                            <li><strong>Stripe Integration:</strong> Connect to a payment processor like Stripe to handle real transactions at checkout.</li>
                             <li><strong>Improved Filtering & Sorting:</strong> Add more advanced options on the shop page, such as sorting by price, rating, or popularity, and filtering by color or brand.</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default Docs;
