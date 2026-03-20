import { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/siteData';

export default function Blog() {
  const categories = ['All', ...new Set(blogPosts.map(p => p.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter(p => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-yellow-100 to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>
            Kidzee <span className="text-primary">Blog</span>
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Parenting tips, educational insights, and fun activities for you and your little one
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-light-gray text-gray hover:bg-orange-50 hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover border border-gray-100 block"
              >
                <div className="h-48 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                  <span className="text-7xl">{post.image}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-gray text-xs">{post.date}</span>
                  </div>
                  <h3 className="font-bold text-dark mb-2 line-clamp-2" style={{ fontFamily: 'Fredoka One', fontSize: '1.1rem' }}>
                    {post.title}
                  </h3>
                  <p className="text-gray text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <span className="text-primary font-bold text-sm">Read More →</span>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <span className="text-7xl block mb-4">📝</span>
              <h3 className="text-xl font-bold text-dark" style={{ fontFamily: 'Fredoka One' }}>No posts in this category yet</h3>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
