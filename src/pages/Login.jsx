import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (result.success) {
      navigate(`/dashboard/${result.role}`);
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="text-4xl">🌈</span>
            <span className="text-3xl font-bold" style={{ fontFamily: 'Fredoka One' }}>
              <span className="text-primary">Kid</span><span className="text-secondary">zee</span>
            </span>
          </Link>
          <p className="text-gray mt-2">Sign in to your dashboard</p>
        </div>

        {/* Login form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6" style={{ fontFamily: 'Fredoka One' }}>Welcome Back!</h2>

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm mb-4">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400"
                placeholder="Enter your password"
              />
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold transition-all hover:shadow-lg cursor-pointer">
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-indigo-600 text-sm font-semibold hover:underline">← Back to Website</Link>
          </div>
        </div>

        {/* Demo credentials */}
        <div className="mt-6 bg-white/80 backdrop-blur-sm rounded-2xl p-6">
          <h3 className="text-sm font-bold text-gray-600 mb-3 text-center">Demo Credentials</h3>
          <div className="space-y-2 text-sm">
            {[
              { role: 'Admin', email: 'admin@kidzee.com', pass: 'admin123', color: 'bg-indigo-100 text-indigo-700' },
              { role: 'Teacher', email: 'teacher@kidzee.com', pass: 'teacher123', color: 'bg-emerald-100 text-emerald-700' },
              { role: 'Parent', email: 'parent@kidzee.com', pass: 'parent123', color: 'bg-sky-100 text-sky-700' },
            ].map((cred) => (
              <button
                key={cred.role}
                onClick={() => { setEmail(cred.email); setPassword(cred.pass); }}
                className={`w-full flex items-center justify-between ${cred.color} rounded-lg px-4 py-2.5 hover:opacity-80 transition-opacity cursor-pointer`}
              >
                <span className="font-semibold">{cred.role}</span>
                <span className="text-xs opacity-75">{cred.email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
