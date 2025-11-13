'use client'
import React, { useState, useEffect } from 'react';
import { Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function BlogDetailPage({ params }) {
    const { blogId } = params;
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!blogId) return;

        const fetchBlog = async () => {
            try {
                const response = await fetch(`https://adiverse.pythonanywhere.com/api/blogs/${blogId}`);
                const data = await response.json();

                if (data.success) {
                    setBlog(data.data);
                } else {
                    setError(data.error || `Failed to load blog with ID ${blogId}`);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [blogId]);

    const formatDate = (dateString) =>
        new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        });

    if (loading) {
        return <div className="text-center text-gray-400 p-8">Loading blog...</div>;
    }

    if (error) {
        return <div className="text-center text-red-500 p-8">Error: {error}</div>;
    }

    if (!blog) {
        return <div className="text-center text-gray-400 p-8">Blog not found.</div>;
    }

    return (
        <div className="relative min-h-screen w-full bg-gray-950 text-white overflow-y-auto">
            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-4xl mx-auto">
                    {/* Back to Blogs Link */}
                    <Link href="/blogs" className="flex items-center gap-2 text-yellow-400 hover:text-yellow-500 transition-colors duration-200 mb-6">
                        <ArrowLeft size={18} />
                        <span>Back to Blogs</span>
                    </Link>

                    {/* Blog Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-white mb-3">{blog.title}</h1>
                        <div className="flex items-center text-gray-400 text-sm">
                            <Calendar size={14} className="mr-2" />
                            <time dateTime={blog.date}>{formatDate(blog.date)}</time>
                        </div>
                    </div>

                    {/* Blog Image */}
                    {blog.image && (
                        <div className="relative overflow-hidden rounded-2xl h-96 mb-8 border border-gray-700/50">
                            <img
                                src={`https://adiverse.pythonanywhere.com${blog.image}`}
                                alt={blog.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    {/* Blog Content */}
                    <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: blog.description }}>
                    </div>

                    {/* Tags */}
                    {blog.tags && blog.tags.length > 0 && (
                        <div className="flex flex-wrap gap-3 mt-8">
                            {blog.tags.map((tag, index) => (
                                <span key={index} className="text-sm font-medium px-4 py-1.5 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-400/30">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}