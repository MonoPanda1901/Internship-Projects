
import React from 'react';
import { blogPosts } from '../data/blogPosts';
import { BlogPost as BlogPostType } from '../types';

const BlogPostCard: React.FC<{ post: BlogPostType }> = ({ post }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden group">
        <div className="overflow-hidden">
             <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="p-6">
            <p className="text-sm text-gray-500 mb-2">{post.date} &bull; by {post.author}</p>
            <h3 className="text-xl font-bold mb-2 text-gray-800">{post.title}</h3>
            <p className="text-gray-600 mb-4">{post.excerpt}</p>
            <a href="#" className="font-semibold text-red-500 hover:text-red-600 transition">Read More &rarr;</a>
        </div>
    </div>
);

const Blog: React.FC = () => {
    return (
        <div className="py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-extrabold text-gray-900">From The Blog</h1>
                    <p className="mt-4 text-lg text-gray-600">Insights, stories, and updates from the world of Driftly.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map(post => (
                        <BlogPostCard key={post.id} post={post} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Blog;