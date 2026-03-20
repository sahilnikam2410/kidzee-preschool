import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaCheckCircle } from 'react-icons/fa';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-pink-100 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>
            Get in <span className="text-pink">Touch</span>
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            We'd love to hear from you! Reach out for any queries about admissions, programs, or franchise opportunities.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-dark" style={{ fontFamily: 'Fredoka One' }}>Contact Information</h2>
              {[
                { icon: FaPhone, title: 'Phone', info: '+91 93200 63100', sub: 'Toll-free helpline', color: 'text-primary', bg: 'bg-light-orange' },
                { icon: FaEnvelope, title: 'Email', info: 'info@kidzee.com', sub: 'We reply within 24 hours', color: 'text-secondary', bg: 'bg-light-purple' },
                { icon: FaMapMarkerAlt, title: 'Head Office', info: '123 Learning Avenue', sub: 'Mumbai, Maharashtra 400001', color: 'text-green', bg: 'bg-light-green' },
                { icon: FaClock, title: 'Working Hours', info: 'Mon - Sat: 9:00 AM - 6:00 PM', sub: 'Sunday: Closed', color: 'text-blue', bg: 'bg-light-blue' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center shrink-0`}>
                    <item.icon className={`${item.color} text-lg`} />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark text-sm">{item.title}</h4>
                    <p className="text-dark text-sm">{item.info}</p>
                    <p className="text-gray text-xs">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-light-green rounded-3xl p-12 text-center">
                  <FaCheckCircle className="text-green text-6xl mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-dark mb-2" style={{ fontFamily: 'Fredoka One' }}>Message Sent!</h3>
                  <p className="text-gray mb-4">Thank you for reaching out. Our team will get back to you shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-primary">Send Another Message</button>
                </div>
              ) : (
                <div className="bg-light-gray rounded-3xl p-8 md:p-10">
                  <h2 className="text-2xl font-bold text-dark mb-6" style={{ fontFamily: 'Fredoka One' }}>Send Us a Message</h2>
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
                        <label className="block text-sm font-semibold text-dark mb-1">Phone</label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-dark mb-1">Subject *</label>
                        <select name="subject" required value={form.subject} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white">
                          <option value="">Select Subject</option>
                          <option>Admission Enquiry</option>
                          <option>Franchise Enquiry</option>
                          <option>General Query</option>
                          <option>Feedback</option>
                          <option>Complaint</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-dark mb-1">Message *</label>
                      <textarea name="message" rows={5} required value={form.message} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none" />
                    </div>
                    <button type="submit" className="btn-primary">Send Message</button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-light-gray">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="section-title text-dark mb-10">
            Frequently Asked <span className="text-secondary">Questions</span>
          </h2>
          {[
            { q: 'What is the right age to enroll my child?', a: 'Kidzee accepts children from 1.5 years for Playgroup, 2.5 years for Nursery, and 3.5 years for Kindergarten. Daycare is available from 6 months.' },
            { q: 'What are the school timings?', a: 'Regular school hours are 8:30 AM to 12:30 PM. Daycare extends up to 6:00 PM. Timings may vary by centre.' },
            { q: 'Is there a trial class available?', a: 'Yes! We offer a free trial class so your child can experience the Kidzee environment before enrollment.' },
            { q: 'How do I find a centre near me?', a: 'Use our Centre Locator page to find the nearest Kidzee centre by city or area name.' },
            { q: 'What safety measures are in place?', a: 'All centres have CCTV surveillance, child-proof furniture, trained staff, fire safety equipment, and strict visitor protocols.' },
          ].map((faq, i) => (
            <details key={i} className="bg-white rounded-xl mb-3 shadow-sm group">
              <summary className="px-6 py-4 font-bold text-dark cursor-pointer flex items-center justify-between list-none">
                {faq.q}
                <span className="text-primary text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div className="px-6 pb-4 text-gray text-sm leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
