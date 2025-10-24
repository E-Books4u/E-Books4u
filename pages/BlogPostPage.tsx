
import React, { useContext } from 'react';
import { AppContext, Page } from '../context/AppContext';
import { blogPosts } from '../data/mockData';
import BlogPostCard from '../components/BlogPostCard';

interface BlogPostPageProps {
  postId: number;
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ postId }) => {
  const { navigateTo } = useContext(AppContext);
  const post = blogPosts.find(p => p.id === postId);

  if (!post) {
    return <div className="text-center py-20">Post not found. <button onClick={() => navigateTo(Page.BLOG)} className="text-primary-500">Go back to blog</button></div>;
  }
  
  const relatedPosts = blogPosts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto">
      <article>
        <header className="mb-8">
            <div className="flex items-center gap-x-4 text-xs mb-2">
                <time dateTime={post.date} className="text-gray-500 dark:text-gray-400">
                    {post.date}
                </time>
                <span className="relative z-10 rounded-full bg-primary-50 px-3 py-1.5 font-medium text-primary-600 dark:bg-primary-900/50 dark:text-primary-400">
                    {post.category}
                </span>
            </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">{post.title}</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">by {post.author}</p>
        </header>
        
        <img src={post.featuredImage} alt={post.title} className="w-full rounded-lg shadow-lg mb-8" />
        
        <div 
          className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 prose-headings:text-gray-900 dark:prose-headings:text-white prose-a:text-primary-600 dark:prose-a:text-primary-400"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

      </article>

      {relatedPosts.length > 0 && (
          <aside className="mt-16 pt-12 border-t dark:border-gray-700">
              <h2 className="text-2xl font-bold mb-6">Related Posts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {relatedPosts.map(p => <BlogPostCard key={p.id} post={p} />)}
              </div>
          </aside>
      )}
    </div>
  );
};

export default BlogPostPage;
