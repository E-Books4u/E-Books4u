import React, { useContext } from 'react';
import { BlogPost } from '../types';
import { AppContext, Page } from '../context/AppContext';

interface BlogPostCardProps {
  post: BlogPost;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post }) => {
  const { navigateTo } = useContext(AppContext);

  return (
    <article onClick={() => navigateTo(Page.BLOG_POST, post.id)} className="cursor-pointer group flex flex-col overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:shadow-xl transition-shadow duration-300">
        <div className="flex-shrink-0">
            <img className="h-48 w-full object-cover" src={post.featuredImage} alt={post.title} />
        </div>
        <div className="flex flex-1 flex-col justify-between p-6">
            <div className="flex-1">
                <div className="flex items-center gap-x-4 text-xs">
                    <time dateTime={post.date} className="text-gray-500 dark:text-gray-400">
                        {post.date}
                    </time>
                    <span className="relative z-10 rounded-full bg-primary-50 px-3 py-1.5 font-medium text-primary-600 dark:bg-primary-900/50 dark:text-primary-400">
                        {post.category}
                    </span>
                </div>
                <div className="mt-4 block">
                    <h3 className="text-lg font-semibold leading-6 text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                        {post.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600 dark:text-gray-300">{post.excerpt}</p>
                </div>
            </div>
            <div className="mt-6 flex items-center gap-x-4">
                <div className="text-sm leading-6">
                    <p className="font-semibold text-gray-900 dark:text-white">
                        {post.author}
                    </p>
                </div>
            </div>
        </div>
    </article>
  );
};

export default BlogPostCard;