import { Link } from 'react-router-dom';
import { leadershipTeam } from '../data/siteData';
import StatsSection from '../components/StatsSection';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function About() {
  const [storyRef, storyVisible] = useScrollAnimation();
  const [visionRef, visionVisible] = useScrollAnimation();
  const [pedRef, pedVisible] = useScrollAnimation();

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-purple-100 to-pink-50 py-20 relative overflow-hidden">
        <div className="absolute top-10 right-20 w-24 h-24 bg-secondary/10 rounded-full floating-shape" />
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-primary/10 rounded-full floating-shape" style={{ animationDelay: '2s' }} />
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>
            About <span className="text-secondary">Kidzee</span>
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            India's leading preschool chain, nurturing young minds with love, care, and innovation since 1991
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white" ref={storyRef}>
        <div className="max-w-7xl mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center ${storyVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <div>
              <div className="bg-gradient-to-br from-light-orange to-light-purple rounded-3xl p-12 flex items-center justify-center">
                <span className="text-[150px]">🏫</span>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6" style={{ fontFamily: 'Fredoka One' }}>
                Our <span className="text-primary">Story</span>
              </h2>
              <p className="text-gray leading-relaxed mb-4">
                Founded in 1991, Kidzee started with a simple yet powerful vision - to provide quality early childhood education that nurtures the potential in every child. What began as a single preschool has grown into India's largest preschool chain with over 1,900 centres across 750+ cities.
              </p>
              <p className="text-gray leading-relaxed mb-4">
                Our journey has been driven by the belief that every child is unique and deserves an environment that celebrates their individuality while building essential skills for life.
              </p>
              <p className="text-gray leading-relaxed">
                Today, Kidzee continues to innovate in early childhood education, combining research-backed methodologies with warmth and care to create the perfect learning environment for young minds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-light-gray" id="vision" ref={visionRef}>
        <div className="max-w-7xl mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-8 ${visionVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <div className="bg-white rounded-3xl p-10 shadow-sm">
              <div className="w-16 h-16 bg-light-orange rounded-2xl flex items-center justify-center text-3xl mb-6">🔭</div>
              <h3 className="text-2xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>Our Vision</h3>
              <p className="text-gray leading-relaxed">
                To be the global leader in early childhood education, creating a world where every child has access to quality preschool education that prepares them for lifelong success and happiness.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-10 shadow-sm">
              <div className="w-16 h-16 bg-light-purple rounded-2xl flex items-center justify-center text-3xl mb-6">🎯</div>
              <h3 className="text-2xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>Our Mission</h3>
              <p className="text-gray leading-relaxed">
                To nurture each child's potential through innovative, research-backed pedagogy in a safe, stimulating environment that fosters holistic development - cognitive, emotional, social, and physical.
              </p>
            </div>
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Pedagogy */}
      <section className="py-20 bg-white" id="pedagogy" ref={pedRef}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-dark">
            Our <span className="text-primary">Pedagogy</span> - Pedilab
          </h2>
          <p className="section-subtitle">
            A unique, research-backed methodology that combines structured learning with creative exploration
          </p>

          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${pedVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            {[
              { icon: '🧠', title: 'Cognitive Development', desc: 'Problem-solving, critical thinking, and logical reasoning through engaging activities', color: 'bg-light-blue' },
              { icon: '❤️', title: 'Emotional Intelligence', desc: 'Self-awareness, empathy, and emotional regulation through guided interactions', color: 'bg-light-pink' },
              { icon: '🤝', title: 'Social Skills', desc: 'Communication, teamwork, and leadership through collaborative projects', color: 'bg-light-green' },
              { icon: '🏃', title: 'Physical Development', desc: 'Fine and gross motor skills through age-appropriate physical activities', color: 'bg-light-orange' },
              { icon: '🎨', title: 'Creative Expression', desc: 'Art, music, dance, and drama to nurture imagination and self-expression', color: 'bg-light-purple' },
              { icon: '🌍', title: 'Global Awareness', desc: 'Cultural sensitivity, environmental consciousness, and digital literacy', color: 'bg-light-blue' },
            ].map((item, i) => (
              <div key={i} className={`${item.color} rounded-2xl p-8 card-hover`}>
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h3 className="text-lg font-bold text-dark mb-2" style={{ fontFamily: 'Fredoka One' }}>{item.title}</h3>
                <p className="text-gray text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-light-gray" id="leadership">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-dark">
            Our <span className="text-secondary">Leadership</span>
          </h2>
          <p className="section-subtitle">
            Meet the visionaries driving Kidzee's mission of quality early education
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipTeam.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 text-center card-hover shadow-sm">
                <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full flex items-center justify-center text-5xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="font-bold text-dark text-lg" style={{ fontFamily: 'Fredoka One' }}>{member.name}</h3>
                <p className="text-primary text-sm font-semibold mb-3">{member.role}</p>
                <p className="text-gray text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-secondary to-secondary-dark text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Fredoka One' }}>
            Want to Know More?
          </h2>
          <p className="text-white/80 mb-8">Schedule a visit to your nearest Kidzee centre and see the magic in action!</p>
          <Link to="/centres" className="bg-white text-secondary px-10 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-xl inline-block">
            Find a Centre Near You
          </Link>
        </div>
      </section>
    </>
  );
}
