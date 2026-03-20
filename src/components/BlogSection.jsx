import { Link } from 'react-router-dom';
import { blogPosts } from '../data/siteData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function BlogSection() {
  const [ref, isVisible] = useScrollAnimation();
  const featured = blogPosts.slice(0, 3);

  return (
    <section className="py-20 bg-light-gray" ref={ref}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="section-title text-dark">
          Latest from Our <span className="text-secondary">Blog</span>
        </h2>
        <p className="section-subtitle">
          Tips, insights, and stories to help you in your parenting journey
        </p>

        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          {featured.map((post, i) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover block"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="h-48 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                <span className="text-7xl">{post.image}</span>
              </div>
              <div className="p-6">
                <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
                  {post.category}
                </span>
                <h3 className="font-bold text-dark mb-2 line-clamp-2" style={{ fontFamily: 'Fredoka One', fontSize: '1.1rem' }}>
                  {post.title}
                </h3>
                <p className="text-gray text-sm mb-3 line-clamp-2">{post.excerpt}</p>
                <span className="text-primary font-bold text-sm">Read More →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/blog" className="btn-outline">View All Posts</Link>
        </div>
      </div>
    </section>
  );
}
