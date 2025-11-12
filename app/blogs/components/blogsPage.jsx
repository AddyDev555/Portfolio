'use client'
import React, { useState, useEffect } from 'react'
import { Menu, X, Linkedin, Github, ExternalLink, Calendar } from 'lucide-react'
import { FaXTwitter } from 'react-icons/fa6'
import Link from 'next/link'

export default function BlogsPage() {
    const [isMenu, setIsMenu] = useState(false);
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const socialMedia = [
        {
            id: 1,
            link: "https://www.linkedin.com/in/aditya-patil-b5a9b425a/",
            icon: <Linkedin size={15} />,
            label: "LinkedIn",
            color: "hover:text-blue-400",
        },
        {
            id: 2,
            link: "https://github.com/AddyDev555",
            icon: <Github size={15} />,
            label: "GitHub",
            color: "hover:text-purple-500",
        },
        {
            id: 3,
            link: "https://x.com/AdityaPati_04",
            icon: <FaXTwitter size={15} />,
            label: "X",
            color: "hover:text-white-500",
        },
    ];

    const menuItems = [
        { name: "Home", href: "/" },
        { name: "Projects", href: "/projects" },
        { name: "Contact", href: "/contact" },
        { name: "Blogs", href: "/blogs" },
    ];

    // ✅ Fetch blogs from Flask backend
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await fetch("https://adiverse.pythonanywhere.com/api/blogs"); // change to your hosted URL if needed
                const data = await response.json();

                if (data.success) {
                    setBlogs(data.data);
                } else {
                    setError(data.error || "Failed to load blogs");
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const formatDate = (dateString) =>
        new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        });

    return (
        <div className="relative h-[100vh] w-full overflow-scroll">
            <div>
                {/* ---------- Menu ---------- */}
                <div className="absolute top-1 right-0.5 lg:top-3 lg:right-3 flex items-center z-30 menu-container">
                    <button
                        onClick={() => setIsMenu(!isMenu)}
                        className="p-2 hover:bg-white/10 cursor-pointer rounded-lg transition-colors duration-200"
                    >
                        {isMenu ? <X size={28} color="white" /> : <Menu size={28} color="white" />}
                    </button>
                    {isMenu && (
                        <div className="absolute top-full right-0 mt-2 w-48 bg-[#1f1f2e] rounded-lg shadow-xl border border-gray-700 overflow-hidden animate-in slide-in-from-top-2 duration-200">
                            <div className="py-2">
                                {menuItems.map((item, index) => (
                                    <Link
                                        key={index}
                                        href={item.href}
                                        className="block px-4 py-3 text-white hover:bg-yellow-500/20 hover:text-yellow-500 transition-all duration-200 text-sm font-medium border-b border-gray-700/50 last:border-b-0"
                                        onClick={() => setIsMenu(false)}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                            <div className="px-4 py-3 border-t border-gray-700/50 bg-gray-800/30">
                                <div className="flex items-center justify-center gap-3">
                                    {socialMedia.map(({ id, icon, link, label, color }) => (
                                        <Link
                                            key={id}
                                            href={link}
                                            target="_blank"
                                            className={`p-2 rounded-lg bg-white/5 ${color} hover:bg-white/10 transition-all duration-300 hover:scale-110`}
                                            title={label}
                                            onClick={() => setIsMenu(false)}
                                        >
                                            <span className="text-gray-300 hover:text-current transition-colors duration-200">
                                                {icon}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* ---------- Blogs Section ---------- */}
                <div className="p-4 sm:p-6 lg:p-8 border border-gray-700">
                    <div className="border-b border-gray-700 mb-6">
                        <h2 className="text-2xl font-semibold capitalize pb-4">My Blogs</h2>
                    </div>

                    {/* Loading / Error / Data States */}
                    {loading ? (
                        <p className="text-gray-400 text-center">Loading blogs...</p>
                    ) : error ? (
                        <p className="text-red-500 text-center">Error: {error}</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {blogs.map((post) => (
                                <div
                                    key={post.id}
                                    className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-yellow-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-yellow-500/10"
                                >
                                    {/* Image */}
                                    <div className="relative overflow-hidden h-48 bg-gray-800">
                                        <img
                                            src={`https://adiverse.pythonanywhere.com${post.image}`}
                                            alt={post.title}
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="flex items-center text-gray-400 text-xs mb-2">
                                            <Calendar size={14} className="mr-1" />
                                            <time dateTime={post.date}>{formatDate(post.date)}</time>
                                        </div>

                                        <h2 className="text-xl font-semibold text-white mb-2">{post.title}</h2>
                                        <p className="text-gray-400 text-sm mb-4 line-clamp-3">{post.description}</p>

                                        {/* ✅ Tags */}
                                        {post.tags && post.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {post.tags.map((tag, index) => (
                                                    <span
                                                        key={index}
                                                        className="text-xs font-medium px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-400/30"
                                                    >
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        {/* Read More */}
                                        <Link
                                            href="#"
                                            className="flex items-center justify-center gap-2 px-2 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-medium rounded-lg transition-colors duration-200"
                                        >
                                            <ExternalLink size={16} />
                                            <span className="text-sm">Read More</span>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
