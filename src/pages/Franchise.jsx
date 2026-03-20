import { useState } from 'react';
import { franchiseFeatures } from '../data/siteData';
import StatsSection from '../components/StatsSection';
import { FaCheckCircle } from 'react-icons/fa';

export default function Franchise() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', state: '', investment: '', experience: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-100 to-red-50 py-20 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full floating-shape" />
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>
            Own a <span className="text-primary">Kidzee</span> Franchise
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Join India's most trusted preschool brand. Low investment, high returns, and the joy of shaping young minds.
          </p>
        </div>
      </section>

      {/* Why franchise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-dark">
            Why Partner with <span className="text-primary">Kidzee?</span>
          </h2>
          <p className="section-subtitle">Build a rewarding business while making a difference in children's lives</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {franchiseFeatures.map((f, i) => (
              <div key={i} className="bg-light-gray rounded-2xl p-8 card-hover">
                <span className="text-4xl block mb-4">{f.icon}</span>
                <h3 className="text-lg font-bold text-dark mb-2" style={{ fontFamily: 'Fredoka One' }}>{f.title}</h3>
                <p className="text-gray text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-dark">
            How It <span className="text-secondary">Works</span>
          </h2>
          <p className="section-subtitle">Simple steps to start your Kidzee franchise</p>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Apply', desc: 'Fill the franchise enquiry form', icon: '📝' },
              { step: '02', title: 'Evaluate', desc: 'Our team reviews your application', icon: '🔍' },
              { step: '03', title: 'Setup', desc: 'Centre setup with our support', icon: '🏗️' },
              { step: '04', title: 'Launch', desc: 'Grand opening and student enrollment', icon: '🚀' },
            ].map((item, i) => (
              <div key={i} className="text-center relative">
                <div className="w-20 h-20 bg-light-orange rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mx-auto -mt-6 mb-3 relative z-10 border-4 border-white">
                  {item.step}
                </div>
                <h3 className="font-bold text-dark" style={{ fontFamily: 'Fredoka One' }}>{item.title}</h3>
                <p className="text-gray text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="section-title text-dark mb-10">
            Franchise <span className="text-primary">Enquiry</span>
          </h2>

          {submitted ? (
            <div className="bg-light-green rounded-3xl p-12 text-center">
              <FaCheckCircle className="text-green text-6xl mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-dark mb-2" style={{ fontFamily: 'Fredoka One' }}>Application Received!</h3>
              <p className="text-gray">Our franchise team will contact you within 48 hours to discuss the opportunity.</p>
              <button onClick={() => setSubmitted(false)} className="btn-primary mt-6">Submit Another</button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-1">Full Name *</label>
                    <input type="text" name="name" required value={form.name} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-1">Email *</label>
                    <input type="email" name="email" required value={form.email} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-1">Phone *</label>
                    <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-1">City *</label>
                    <input type="text" name="city" required value={form.city} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-1">State *</label>
                    <input type="text" name="state" required value={form.state} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-1">Investment Budget</label>
                    <select name="investment" value={form.investment} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white">
                      <option value="">Select Range</option>
                      <option>5 - 10 Lakhs</option>
                      <option>10 - 20 Lakhs</option>
                      <option>20 - 50 Lakhs</option>
                      <option>50 Lakhs+</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark mb-1">Previous Experience in Education</label>
                  <select name="experience" value={form.experience} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white">
                    <option value="">Select</option>
                    <option>No experience</option>
                    <option>1-3 years</option>
                    <option>3-5 years</option>
                    <option>5+ years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark mb-1">Message</label>
                  <textarea name="message" rows={4} value={form.message} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none" />
                </div>
                <button type="submit" className="btn-primary w-full text-center">Submit Franchise Application</button>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
