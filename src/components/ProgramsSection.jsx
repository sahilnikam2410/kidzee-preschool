import { Link } from 'react-router-dom';
import { programs } from '../data/siteData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function ProgramsSection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="section-title text-dark">
          Our <span className="text-primary">Programs</span>
        </h2>
        <p className="section-subtitle">
          Age-appropriate programs designed to nurture every aspect of your child's development
        </p>

        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          {programs.map((program, i) => (
            <div
              key={program.id}
              className={`${program.color} rounded-2xl p-6 border-b-4 ${program.borderColor} card-hover`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-5xl mb-4">{program.icon}</div>
              <h3 className="text-xl font-bold text-dark mb-1" style={{ fontFamily: 'Fredoka One' }}>
                {program.name}
              </h3>
              <p className="text-primary font-semibold text-sm mb-3">{program.age}</p>
              <p className="text-gray text-sm mb-4 leading-relaxed">{program.description}</p>
              <Link
                to={`/programs#${program.id}`}
                className="text-primary font-bold text-sm hover:underline inline-flex items-center gap-1"
              >
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
