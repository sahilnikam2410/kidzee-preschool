import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { heroSlides } from '../data/siteData';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[current];

  return (
    <section className={`relative bg-gradient-to-br ${slide.bgColor} min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden transition-all duration-700`}>
      {/* Decorative shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full floating-shape" />
      <div className="absolute top-40 right-20 w-24 h-24 bg-secondary/10 rounded-full floating-shape" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-accent/20 rounded-full floating-shape" style={{ animationDelay: '4s' }} />
      <div className="absolute bottom-40 right-1/3 w-16 h-16 bg-green/10 rounded-full floating-shape" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/3 left-1/3 w-12 h-12 bg-pink/10 rounded-full floating-shape" style={{ animationDelay: '3s' }} />

      {/* Wavy bottom */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60C240 120 480 0 720 60C960 120 1200 0 1440 60V120H0V60Z" fill="white"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left animate-fadeInUp" key={current}>
            <div className="inline-block bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-semibold text-secondary mb-6">
              🌟 India's #1 Preschool Chain
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight mb-6" style={{ fontFamily: 'Fredoka One' }}>
              {slide.title}
            </h1>
            <p className="text-lg text-gray mb-8 max-w-lg">
              {slide.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to={slide.ctaLink} className="btn-primary text-center">
                {slide.cta}
              </Link>
              <Link to="/programs" className="btn-outline text-center">
                Our Programs
              </Link>
            </div>
          </div>

          <div className="hidden md:flex justify-center items-center">
            <div className="relative">
              <div className="text-[200px] leading-none animate-fadeInUp">
                {slide.emoji}
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -left-8 text-5xl floating-shape opacity-100" style={{ animationDelay: '1s' }}>📚</div>
              <div className="absolute -bottom-4 -right-8 text-5xl floating-shape opacity-100" style={{ animationDelay: '2s' }}>🎨</div>
              <div className="absolute top-1/2 -left-16 text-4xl floating-shape opacity-100" style={{ animationDelay: '3s' }}>🧩</div>
              <div className="absolute top-0 right-0 text-4xl floating-shape opacity-100" style={{ animationDelay: '0.5s' }}>✏️</div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex justify-center md:justify-start gap-3 mt-8 relative z-10">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
                i === current ? 'w-10 bg-primary' : 'w-3 bg-gray/30 hover:bg-gray/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Nav arrows */}
      <button
        onClick={() => setCurrent((current - 1 + heroSlides.length) % heroSlides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 cursor-pointer hidden md:flex"
      >
        <FaChevronLeft className="text-primary" />
      </button>
      <button
        onClick={() => setCurrent((current + 1) % heroSlides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 cursor-pointer hidden md:flex"
      >
        <FaChevronRight className="text-primary" />
      </button>
    </section>
  );
}
