import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { programs } from '../data/siteData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import CTASection from '../components/CTASection';

export default function Programs() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  }, [location]);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-100 to-yellow-50 py-20 relative overflow-hidden">
        <div className="absolute top-10 left-20 w-24 h-24 bg-primary/10 rounded-full floating-shape" />
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>
            Our <span className="text-primary">Programs</span>
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Age-appropriate programs crafted by experts to ensure holistic development of your child
          </p>
        </div>
      </section>

      {/* Programs overview */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {programs.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className={`${p.color} px-6 py-3 rounded-full font-bold text-sm border-b-2 ${p.borderColor} hover:scale-105 transition-all`}
              >
                {p.icon} {p.name} ({p.age})
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Program details */}
      {programs.map((program, index) => (
        <ProgramDetail key={program.id} program={program} index={index} />
      ))}

      {/* Daily schedule */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-dark">
            A Day at <span className="text-primary">Kidzee</span>
          </h2>
          <p className="section-subtitle">A typical day filled with fun, learning, and growth</p>

          <div className="max-w-3xl mx-auto">
            {[
              { time: '8:30 AM', activity: 'Welcome Circle & Free Play', icon: '👋', color: 'border-primary' },
              { time: '9:00 AM', activity: 'Circle Time & Calendar', icon: '📅', color: 'border-secondary' },
              { time: '9:30 AM', activity: 'Structured Learning Activity', icon: '📖', color: 'border-green' },
              { time: '10:15 AM', activity: 'Snack Break & Outdoor Play', icon: '🍎', color: 'border-primary' },
              { time: '11:00 AM', activity: 'Art & Creative Expression', icon: '🎨', color: 'border-pink' },
              { time: '11:45 AM', activity: 'Music & Movement', icon: '🎵', color: 'border-blue' },
              { time: '12:15 PM', activity: 'Story Time & Wrap Up', icon: '📚', color: 'border-secondary' },
              { time: '12:30 PM', activity: 'Goodbye Circle & Dismissal', icon: '🤗', color: 'border-primary' },
            ].map((item, i) => (
              <div key={i} className={`flex items-center gap-6 bg-white rounded-xl p-4 mb-3 border-l-4 ${item.color} shadow-sm`}>
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <span className="text-primary font-bold text-sm">{item.time}</span>
                  <p className="font-semibold text-dark">{item.activity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

function ProgramDetail({ program, index }) {
  const [ref, isVisible] = useScrollAnimation();
  const isReversed = index % 2 !== 0;

  return (
    <section
      id={program.id}
      className={`py-20 ${index % 2 === 0 ? 'bg-white' : 'bg-light-gray'}`}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className={`grid md:grid-cols-2 gap-12 items-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <div className={isReversed ? 'md:order-2' : ''}>
            <span className="inline-block bg-primary/10 text-primary text-sm font-bold px-4 py-1 rounded-full mb-4">
              {program.age}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>
              {program.name}
            </h2>
            <p className="text-gray leading-relaxed mb-6">{program.description}</p>
            <h4 className="font-bold text-dark mb-3">Key Focus Areas:</h4>
            <ul className="space-y-2 mb-6">
              {program.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-gray">
                  <span className="w-6 h-6 bg-green/10 text-green rounded-full flex items-center justify-center text-xs">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/admissions" className="btn-primary">Enroll Now</Link>
          </div>
          <div className={`${program.color} rounded-3xl p-12 flex items-center justify-center ${isReversed ? 'md:order-1' : ''}`}>
            <span className="text-[140px]">{program.icon}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
