import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/siteData';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <section className="py-32 text-center">
        <span className="text-7xl block mb-4">🔍</span>
        <h1 className="text-3xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>Post Not Found</h1>
        <Link to="/blog" className="btn-primary">Back to Blog</Link>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-yellow-100 to-orange-50 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <span className="inline-block bg-primary/10 text-primary text-sm font-bold px-4 py-1 rounded-full mb-4">{post.category}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>
            {post.title}
          </h1>
          <p className="text-gray">{post.date}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-16 flex items-center justify-center mb-10">
            <span className="text-[120px]">{post.image}</span>
          </div>

          <div className="prose max-w-none text-gray leading-relaxed space-y-4">
            <p>{post.excerpt}</p>
            <p>
              Early childhood education plays a crucial role in shaping a child's future. During these formative years, children develop cognitive, social, emotional, and physical skills that form the foundation for lifelong learning.
            </p>
            <h2 className="text-2xl font-bold text-dark mt-8 mb-4" style={{ fontFamily: 'Fredoka One' }}>Why This Matters</h2>
            <p>
              Research consistently shows that children who receive quality early education are better prepared for school and life. They develop stronger language skills, better social relationships, and greater confidence.
            </p>
            <p>
              At Kidzee, we believe in nurturing the whole child through our unique Pedilab methodology, which combines play-based learning with structured activities designed for each developmental stage.
            </p>
            <h2 className="text-2xl font-bold text-dark mt-8 mb-4" style={{ fontFamily: 'Fredoka One' }}>Tips for Parents</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Create a stimulating home environment with books, art supplies, and educational toys</li>
              <li>Engage in regular conversations with your child to build vocabulary and communication skills</li>
              <li>Encourage creative play and exploration to develop problem-solving abilities</li>
              <li>Establish consistent routines that provide security and help develop self-discipline</li>
              <li>Read together every day to foster a love for learning and improve literacy skills</li>
            </ul>
            <p>
              Remember, every child develops at their own pace. The key is to provide a supportive, encouraging environment where they feel safe to explore, make mistakes, and grow.
            </p>
          </div>

          {/* Share & nav */}
          <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link to="/blog" className="text-primary font-bold hover:underline">← Back to Blog</Link>
            <div className="flex gap-3">
              <span className="text-gray text-sm">Share:</span>
              {['📘', '🐦', '💼'].map((icon, i) => (
                <button key={i} className="w-8 h-8 bg-light-gray rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-dark text-center mb-8" style={{ fontFamily: 'Fredoka One' }}>Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.filter(p => p.slug !== slug).slice(0, 3).map(p => (
              <Link key={p.id} to={`/blog/${p.slug}`} className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover block">
                <div className="h-36 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                  <span className="text-5xl">{p.image}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-dark text-sm line-clamp-2">{p.title}</h3>
                  <span className="text-primary font-bold text-xs mt-2 inline-block">Read More →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
