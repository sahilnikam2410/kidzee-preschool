import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaPhone, FaChevronDown } from 'react-icons/fa';
import { navLinks } from '../data/siteData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-secondary text-white text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span>Welcome to Kidzee - India's Leading Preschool Chain</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+919320063100" className="flex items-center gap-1 hover:text-accent transition-colors">
              <FaPhone size={12} /> +91 93200 63100
            </a>
            <Link to="/franchise" className="hover:text-accent transition-colors">Own a Franchise</Link>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="flex items-center">
                <span className="text-4xl">🌈</span>
                <div className="ml-2">
                  <span className="text-3xl font-bold" style={{ fontFamily: 'Fredoka One' }}>
                    <span className="text-primary">Kid</span>
                    <span className="text-secondary">zee</span>
                  </span>
                  <p className="text-[10px] text-gray -mt-1 tracking-wider">NURTURING IS OUR NATURE</p>
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative group"
                  onMouseEnter={() => link.submenu && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-1
                      ${location.pathname === link.path ? 'text-primary bg-light-orange' : 'text-dark hover:text-primary hover:bg-orange-50'}`}
                  >
                    {link.name}
                    {link.submenu && <FaChevronDown size={10} />}
                  </Link>

                  {link.submenu && activeDropdown === link.name && (
                    <div className="absolute top-full left-0 bg-white shadow-xl rounded-xl py-2 min-w-[220px] border border-gray-100 animate-fadeInUp">
                      {link.submenu.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className="block px-4 py-2 text-sm text-dark hover:bg-light-orange hover:text-primary transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <Link to="/login" className="hidden md:inline-block text-sm font-semibold text-gray hover:text-primary transition-colors">
                Login
              </Link>
              <Link to="/admissions" className="hidden md:inline-block btn-primary text-sm !px-6 !py-2">
                Enroll Now
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t shadow-xl">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg font-semibold transition-colors
                      ${location.pathname === link.path ? 'text-primary bg-light-orange' : 'text-dark hover:bg-orange-50'}`}
                  >
                    {link.name}
                  </Link>
                  {link.submenu && (
                    <div className="ml-4 space-y-1">
                      {link.submenu.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className="block px-4 py-2 text-sm text-gray hover:text-primary transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/admissions" className="block text-center btn-primary mt-4">
                Enroll Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
