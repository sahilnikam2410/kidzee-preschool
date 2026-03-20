import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaPinterest, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      {/* Newsletter */}
      <div className="bg-secondary py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: 'Fredoka One' }}>
            Stay Connected With Kidzee
          </h3>
          <p className="text-white/80 mb-6 max-w-lg mx-auto">
            Subscribe to our newsletter for parenting tips, updates, and exciting activities for your little ones.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-full text-dark focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-bold transition-all hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <span className="text-3xl">🌈</span>
              <span className="text-2xl font-bold" style={{ fontFamily: 'Fredoka One' }}>
                <span className="text-primary">Kid</span>
                <span className="text-secondary">zee</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              India's leading preschool chain, nurturing young minds since 1991. With 1900+ centres across 750+ cities.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebook, color: 'hover:bg-blue-600' },
                { icon: FaTwitter, color: 'hover:bg-sky-500' },
                { icon: FaInstagram, color: 'hover:bg-pink-600' },
                { icon: FaYoutube, color: 'hover:bg-red-600' },
                { icon: FaPinterest, color: 'hover:bg-red-700' },
              ].map(({ icon: Icon, color }, i) => (
                <a key={i} href="#" className={`w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center transition-all ${color} hover:scale-110`}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4" style={{ fontFamily: 'Fredoka One' }}>Quick Links</h4>
            <ul className="space-y-2">
              {['About Us', 'Programs', 'Admissions', 'Centre Locator', 'Blog', 'Franchise', 'Careers', 'Contact Us'].map(link => (
                <li key={link}>
                  <Link
                    to={`/${link.toLowerCase().replace(/\s+/g, '-').replace('centre-locator', 'centres').replace('contact-us', 'contact').replace('about-us', 'about')}`}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-bold mb-4" style={{ fontFamily: 'Fredoka One' }}>Our Programs</h4>
            <ul className="space-y-2">
              {[
                { name: 'Playgroup (1.5 - 2.5 yrs)', path: '/programs#playgroup' },
                { name: 'Nursery (2.5 - 3.5 yrs)', path: '/programs#nursery' },
                { name: 'Kindergarten (3.5 - 5.5 yrs)', path: '/programs#kindergarten' },
                { name: 'Daycare', path: '/programs#daycare' },
                { name: 'Teacher Training', path: '/programs' },
              ].map(item => (
                <li key={item.name}>
                  <Link to={item.path} className="text-gray-400 hover:text-primary transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4" style={{ fontFamily: 'Fredoka One' }}>Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary mt-1 shrink-0" />
                <span className="text-gray-400 text-sm">Kidzee Education Pvt. Ltd., 123 Learning Avenue, Mumbai - 400001</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-primary shrink-0" />
                <a href="tel:+919320063100" className="text-gray-400 hover:text-primary transition-colors text-sm">+91 93200 63100</a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-primary shrink-0" />
                <a href="mailto:info@kidzee.com" className="text-gray-400 hover:text-primary transition-colors text-sm">info@kidzee.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; 2026 Kidzee Education Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
