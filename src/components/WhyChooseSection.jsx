import { whyChooseUs } from '../data/siteData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function WhyChooseSection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="py-20 bg-light-gray" ref={ref}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="section-title text-dark">
          Why Choose <span className="text-secondary">Kidzee?</span>
        </h2>
        <p className="section-subtitle">
          Trusted by millions of parents across India for quality early childhood education
        </p>

        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          {whyChooseUs.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-sm card-hover"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center text-3xl mb-4`}>
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-dark mb-2" style={{ fontFamily: 'Fredoka One' }}>
                {item.title}
              </h3>
              <p className="text-gray text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
