import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiUsers, FiBook, FiAward } from 'react-icons/fi';
import TutorCard from '../components/TutorCard';

const HomePage = () => {
  const featuredTutors = [
    {
      id: 1,
      name: 'Priya Sharma',
      subject: 'Mathematics (CBSE/JEE)',
      experience: 8,
      rating: 4.9,
      reviews: 245,
      hourlyRate: 500,
      avatar: '👩‍🏫',
      location: 'Delhi'
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      subject: 'Physics (NEET/JEE)',
      experience: 10,
      rating: 4.8,
      reviews: 198,
      hourlyRate: 600,
      avatar: '👨‍🏫',
      location: 'Bangalore'
    },
    {
      id: 3,
      name: 'Kajal Verma',
      subject: 'English Literature',
      experience: 6,
      rating: 4.9,
      reviews: 212,
      hourlyRate: 400,
      avatar: '👩‍🏫',
      location: 'Mumbai'
    }
  ];

  const features = [
    {
      icon: <FiUsers className="text-2xl text-blue-600" />,
      title: 'Certified Indian Tutors',
      description: 'Find highly qualified educators with CBSE, ICSE, and competitive exam expertise'
    },
    {
      icon: <FiBook className="text-2xl text-purple-600" />,
      title: 'Flexible Scheduling',
      description: 'Book sessions anytime that fits your timetable and exam prep schedule'
    },
    {
      icon: <FiAward className="text-2xl text-green-600" />,
      title: 'Proven Results',
      description: 'Help students ace CBSE, ICSE, JEE mains, and medical entrance exams'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        {/* Gradient Background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-primary"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h1 className="text-6xl md:text-7xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-orange-500 via-blue-600 to-green-600 bg-clip-text text-transparent">
                    Indian Online Tutoring
                  </span>
                  <br />
                  <span className="text-gray-900">Made Simple</span>
                </h1>
              </div>
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Connect with certified Indian tutors for CBSE, ICSE, JEE, and NEET. Expert preparation with personalized sessions from your home. Learn from India's best educators.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/tutors"
                  className="btn-primary justify-center"
                >
                  Find a Tutor <FiArrowRight />
                </Link>
                <Link
                  to="/register"
                  className="btn-secondary justify-center"
                >
                  Get Started Free
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="text-8xl animate-float">
                📚
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Why Choose India's Best Online Tutors?
            </h2>
            <p className="text-xl text-gray-600">Everything students need for board exams and competitive entrance tests</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-modern group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tutors Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Featured Expert Tutors
            </h2>
            <p className="text-xl text-gray-600">
              Top-rated educators with proven success in CBSE, ICSE, JEE & NEET
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {featuredTutors.map((tutor) => (
              <TutorCard key={tutor.id} tutor={tutor} />
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/tutors"
              className="btn-primary inline-flex"
            >
              View All Tutors <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative bg-gradient-primary py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '1000+', label: 'Certified Indian Tutors' },
              { number: '50,000+', label: 'Students Taught' },
              { number: '100,000+', label: 'Hours Tutored' },
              { number: '4.9/5', label: 'Student Rating' }
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-5xl font-bold text-white">{stat.number}</div>
                <p className="text-blue-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Ace Your Exams with India's Best Tutors
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Thousands of Indian students have improved their grades and cracked competitive exams. Join them today!
          </p>
          <Link
            to="/register"
            className="btn-primary inline-flex"
          >
            Start Your Learning Journey <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Smart Tutor India</h3>
              <p className="text-gray-400">Connecting Indian students with expert tutors. Prepare for CBSE, ICSE, JEE, and NEET.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/tutors" className="hover:text-white transition">Find Tutors</Link></li>
                <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                <li><a href="#" className="hover:text-white transition">Exam Prep</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Subjects</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">CBSE & ICSE</a></li>
                <li><a href="#" className="hover:text-white transition">JEE & NEET</a></li>
                <li><a href="#" className="hover:text-white transition">All Subjects</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 flex justify-between items-center">
            <p className="text-gray-400">&copy; 2024 Smart Tutor India. All rights reserved. 🇮🇳</p>
            <div className="flex gap-6 text-gray-400">
              <a href="#" className="hover:text-white transition">Twitter</a>
              <a href="#" className="hover:text-white transition">Instagram</a>
              <a href="#" className="hover:text-white transition">YouTube</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
