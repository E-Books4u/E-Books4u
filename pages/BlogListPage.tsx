
import React, { useState, useMemo } from 'react';
import BlogPostCard from '../components/BlogPostCard';
import { blogPosts } from '../data/mockData';

const BlogListPage: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const categories = useMemo(() => ['All', ...Array.from(new Set(blogPosts.map(p => p.category)))], []);

    const filteredPosts = useMemo(() => {
        if (selectedCategory === 'All') {
            return blogPosts;
        }
        return blogPosts.filter(post => post.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <div>
            <div className="text-center py-12 bg-gray-100 dark:bg-gray-800/50 rounded-xl mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">Our Blog</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
                    Insights on AI publishing, writing tips, book reviews, and eBook marketing.
                </p>
            </div>

            <div className="mb-8 flex justify-center flex-wrap gap-2">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                            selectedCategory === category
                                ? 'bg-primary-600 text-white'
                                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map(post => (
                    <BlogPostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
};

export default BlogListPage;
