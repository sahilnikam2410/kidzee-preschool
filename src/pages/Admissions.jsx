import { useState } from 'react';
import { FaCheckCircle, FaPhone, FaEnvelope } from 'react-icons/fa';

export default function Admissions() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    parentName: '', email: '', phone: '', childName: '', childAge: '', city: '', program: '', message: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-100 to-blue-50 py-20 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-20 h-20 bg-green/10 rounded-full floating-shape" />
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>
            <span className="text-green">Admissions</span> Open
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Begin your child's exciting learning journey with Kidzee. Fill in the form below and we'll get in touch!
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-light-green rounded-3xl p-12 text-center">
                  <FaCheckCircle className="text-green text-6xl mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-dark mb-2" style={{ fontFamily: 'Fredoka One' }}>Thank You!</h3>
                  <p className="text-gray">We've received your enquiry. Our team will contact you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-primary mt-6">Submit Another</button>
                </div>
              ) : (
                <div className="bg-light-gray rounded-3xl p-8 md:p-10">
                  <h2 className="text-2xl font-bold text-dark mb-6" style={{ fontFamily: 'Fredoka One' }}>
                    Admission Enquiry Form
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-dark mb-1">Parent's Name *</label>
                        <input type="text" name="parentName" required value={form.parentName} onChange={handleChange}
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
                        <label className="block text-sm font-semibold text-dark mb-1">Phone Number *</label>
                        <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-dark mb-1">Child's Name *</label>
                        <input type="text" name="childName" required value={form.childName} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-dark mb-1">Child's Age *</label>
                        <select name="childAge" required value={form.childAge} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary bg-white">
                          <option value="">Select Age</option>
                          <option>6 months - 1 year</option>
                          <option>1 - 2 years</option>
                          <option>2 - 3 years</option>
                          <option>3 - 4 years</option>
                          <option>4 - 5 years</option>
                          <option>5+ years</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-dark mb-1">Program *</label>
                        <select name="program" required value={form.program} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary bg-white">
                          <option value="">Select Program</option>
                          <option>Playgroup</option>
                          <option>Nursery</option>
                          <option>Kindergarten</option>
                          <option>Daycare</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-1">City *</label>
                      <input type="text" name="city" required value={form.city} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-1">Message (Optional)</label>
                      <textarea name="message" rows={3} value={form.message} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none" />
                    </div>
                    <button type="submit" className="btn-primary w-full text-center">Submit Enquiry</button>
                  </form>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-light-orange rounded-2xl p-8">
                <h3 className="text-xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>Admission Process</h3>
                <div className="space-y-4">
                  {[
                    { step: '01', title: 'Submit Enquiry', desc: 'Fill the form or call us' },
                    { step: '02', title: 'Centre Visit', desc: 'Schedule a visit to your nearest centre' },
                    { step: '03', title: 'Interaction', desc: 'Brief interaction with the child' },
                    { step: '04', title: 'Registration', desc: 'Complete the admission formalities' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-dark text-sm">{item.title}</h4>
                        <p className="text-gray text-xs">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-light-purple rounded-2xl p-8">
                <h3 className="text-xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>Need Help?</h3>
                <div className="space-y-3">
                  <a href="tel:+919320063100" className="flex items-center gap-3 text-gray hover:text-primary transition-colors">
                    <FaPhone className="text-secondary" /> +91 93200 63100
                  </a>
                  <a href="mailto:admissions@kidzee.com" className="flex items-center gap-3 text-gray hover:text-primary transition-colors">
                    <FaEnvelope className="text-secondary" /> admissions@kidzee.com
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 text-white text-center">
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Fredoka One' }}>Early Bird Offer!</h3>
                <p className="text-white/80 text-sm mb-4">Get 10% off on registration fees for admissions before April 30th.</p>
                <div className="text-4xl font-bold mb-1">10% OFF</div>
                <p className="text-white/60 text-xs">*Terms & conditions apply</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
