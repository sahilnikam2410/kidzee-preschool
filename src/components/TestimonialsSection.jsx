import { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { testimonials } from '../data/siteData';

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const perPage = typeof window !== 'undefined' && window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
  const maxIndex = Math.max(0, testimonials.length - perPage);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [maxIndex]);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="section-title text-dark">
          What <span className="text-primary">Parents</span> Say
        </h2>
        <p className="section-subtitle">
          Hear from our happy parents about their child's journey with Kidzee
        </p>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * (100 / perPage)}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.id} className="shrink-0 px-3" style={{ width: `${100 / perPage}%` }}>
                  <div className="bg-light-gray rounded-2xl p-8 h-full">
                    <FaQuoteLeft className="text-primary/20 text-3xl mb-4" />
                    <p className="text-gray text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-2xl">
                        {t.avatar}
                      </div>
                      <div>
                        <h4 className="font-bold text-dark text-sm">{t.name}</h4>
                        <p className="text-gray text-xs">{t.role}</p>
                      </div>
                    </div>
                    <div className="flex gap-1 mt-3">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <FaStar key={i} className="text-accent text-sm" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setCurrent(Math.max(0, current - 1))}
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
          >
            <FaChevronLeft className="text-primary" />
          </button>
          <button
            onClick={() => setCurrent(Math.min(maxIndex, current + 1))}
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
          >
            <FaChevronRight className="text-primary" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${i === current ? 'w-8 bg-primary' : 'w-2.5 bg-gray/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
