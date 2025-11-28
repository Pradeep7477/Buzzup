'use client'
import React from 'react'
import Link from 'next/link';
import Image from 'next/image';

interface Category {
    image: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    list: string;
    gradient?: string;
}

interface CategoryGridProps {
    categories: Category[];
    title?: string;
    subtitle?: string;
}

export default function CategoryGrid({
    categories,
    title = "Hot & Trending Categories",
    subtitle = "Explore all types of popular categories for submit your listings"
}: CategoryGridProps) {
    return (
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12 animate-fade-in-up">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {title}
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        {subtitle}
                    </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categories.map((item, index) => {
                        const Icon = item.icon;
                        const gradient = item.gradient || 'from-blue-500 to-purple-600';

                        return (
                            <div
                                key={index}
                                className="group relative bg-white rounded-3xl p-6 shadow-soft hover:shadow-xl transition-all duration-500 hover:scale-105 border border-gray-100 animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {/* Background Gradient Effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-300`}></div>

                                <Link href="#" className="block">
                                    <div className="text-center">
                                        {/* Icon Container */}
                                        <div className={`relative inline-flex items-center justify-center w-20 h-20 mb-6 rounded-2xl bg-gradient-to-br ${gradient} shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                                            <Icon className="text-white text-2xl" />

                                            {/* Floating Animation */}
                                            <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                                        </div>

                                        {/* Content */}
                                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                                            {item.title}
                                        </h3>

                                        <div className="flex items-center justify-center gap-2 text-gray-600">
                                            <span className="font-semibold text-2xl text-gray-900">{item.list}</span>
                                            <span className="text-sm">Listings</span>
                                        </div>

                                        {/* Hover Arrow */}
                                        <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        );
                    })}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12 animate-fade-in-up">
                    <Link
                        href="/categories"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                        Explore All Categories
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}