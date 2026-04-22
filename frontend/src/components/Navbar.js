import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut } from 'react-icons/fi';

const Navbar = ({ isLoggedIn, userEmail, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    onLogout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white shadow-lg' 
        : 'bg-white/80 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="text-3xl transform group-hover:scale-110 transition">📚</div>
            <div className="hidden sm:block">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Smart Tutor</span>
              <p className="text-xs text-gray-500 -mt-1">India's Learning Platform</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1 items-center">
            <Link to="/" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition">
              Home
            </Link>
            <Link to="/tutors" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition">
              Tutors
            </Link>
            {isLoggedIn && (
              <Link to="/dashboard" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition">
                Dashboard
              </Link>
            )}
            
            <div className="w-px h-6 bg-gray-300 mx-4"></div>

            {isLoggedIn ? (
              <div className="flex items-center space-x-3 ml-4">
                <div className="flex items-center space-x-2 px-4 py-2 bg-blue-50 rounded-lg">
                  <FiUser className="text-blue-600" />
                  <span className="text-sm font-medium text-gray-700">{userEmail.split('@')[0]}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn-modern bg-red-50 text-red-600 hover:bg-red-100 flex items-center space-x-1"
                >
                  <FiLogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex space-x-3 ml-4">
                <Link to="/login" className="btn-modern bg-gray-100 text-gray-700 hover:bg-gray-200">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gray-100">
            <Link to="/" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 transition">
              Home
            </Link>
            <Link to="/tutors" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 transition">
              Tutors
            </Link>
            {isLoggedIn && (
              <Link to="/dashboard" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 transition">
                Dashboard
              </Link>
            )}
            
            <div className="border-t border-gray-100 pt-2 mt-2">
              {isLoggedIn ? (
                <>
                  <div className="px-3 py-2 text-sm font-medium text-gray-700">{userEmail}</div>
                  <button
                    onClick={handleLogout}
                    className="w-full btn-modern bg-red-50 text-red-600 justify-center mt-2"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="space-y-2">
                  <Link to="/login" className="btn-modern bg-gray-100 text-gray-700 block text-center">
                    Login
                  </Link>
                  <Link to="/register" className="btn-primary block text-center">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
