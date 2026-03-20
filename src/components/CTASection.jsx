import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white rounded-full" />
        <div className="absolute top-1/2 right-10 w-32 h-32 bg-white rounded-full" />
        <div className="absolute bottom-0 left-1/3 w-24 h-24 bg-white rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Fredoka One' }}>
          Give Your Child the Best Start in Life!
        </h2>
        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
          Join thousands of happy families who trust Kidzee for their child's early education journey. Admissions now open!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/admissions"
            className="bg-white text-primary px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl inline-block"
          >
            Enroll Your Child
          </Link>
          <Link
            to="/contact"
            className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:bg-white hover:text-primary inline-block"
          >
            Talk to Us
          </Link>
        </div>
      </div>
    </section>
  );
}
