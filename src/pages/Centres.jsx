import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { centres } from '../data/siteData';
import { FaMapMarkerAlt, FaPhone, FaSearch } from 'react-icons/fa';

export default function Centres() {
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const cities = useMemo(() => [...new Set(centres.map(c => c.city))].sort(), []);
  const states = useMemo(() => [...new Set(centres.map(c => c.state))].sort(), []);

  const filtered = useMemo(() => {
    return centres.filter(c => {
      const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.city.toLowerCase().includes(search.toLowerCase()) ||
        c.state.toLowerCase().includes(search.toLowerCase()) ||
        c.address.toLowerCase().includes(search.toLowerCase());
      const matchCity = !selectedCity || c.city === selectedCity;
      return matchSearch && matchCity;
    });
  }, [search, selectedCity]);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-100 to-green-50 py-20 relative overflow-hidden">
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue/10 rounded-full floating-shape" />
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-4" style={{ fontFamily: 'Fredoka One' }}>
            Find a <span className="text-blue">Centre</span> Near You
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto mb-8">
            With 1900+ centres across 750+ cities, there's always a Kidzee near you
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray" />
              <input
                type="text"
                placeholder="Search by city, area, or centre name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue text-dark"
              />
            </div>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="px-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue/50 bg-white text-dark"
            >
              <option value="">All Cities</option>
              {cities.map(city => <option key={city} value={city}>{city}</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-gray mb-6 font-semibold">{filtered.length} centre{filtered.length !== 1 ? 's' : ''} found</p>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-7xl block mb-4">🔍</span>
              <h3 className="text-2xl font-bold text-dark mb-2" style={{ fontFamily: 'Fredoka One' }}>No Centres Found</h3>
              <p className="text-gray mb-6">Try a different search or city filter</p>
              <button onClick={() => { setSearch(''); setSelectedCity(''); }} className="btn-primary">Clear Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((centre) => (
                <div key={centre.id} className="bg-light-gray rounded-2xl p-6 card-hover border border-gray-100">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue/10 rounded-xl flex items-center justify-center shrink-0">
                      <FaMapMarkerAlt className="text-blue text-lg" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark" style={{ fontFamily: 'Fredoka One' }}>{centre.name}</h3>
                      <p className="text-primary text-sm font-semibold">{centre.city}, {centre.state}</p>
                    </div>
                  </div>
                  <p className="text-gray text-sm mb-3">{centre.address}</p>
                  <a href={`tel:${centre.phone}`} className="flex items-center gap-2 text-sm text-gray hover:text-primary transition-colors mb-4">
                    <FaPhone size={12} /> {centre.phone}
                  </a>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {centre.programs.map(p => (
                      <span key={p} className="bg-white text-xs font-semibold text-gray px-3 py-1 rounded-full border border-gray-200">
                        {p}
                      </span>
                    ))}
                  </div>
                  <Link to="/admissions" className="text-primary font-bold text-sm hover:underline">
                    Enquire Now →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Map placeholder */}
      <section className="py-16 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="section-title text-dark mb-8">
            We're Across <span className="text-blue">India</span>
          </h2>
          <div className="bg-gradient-to-br from-blue-100 to-green-50 rounded-3xl p-16 flex items-center justify-center">
            <div>
              <span className="text-8xl block mb-4">🗺️</span>
              <p className="text-gray font-semibold">1900+ Centres | 750+ Cities | Pan India</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
