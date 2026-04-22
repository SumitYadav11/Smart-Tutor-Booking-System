import React, { useState, useEffect } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';
import TutorCard from '../components/TutorCard';
import axios from 'axios';

const TutorsPage = () => {
  const [tutors, setTutors] = useState([]);
  const [filteredTutors, setFilteredTutors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [loading, setLoading] = useState(true);

  // Dummy tutors data
  const dummyTutors = [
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
      name: 'Neha Gupta',
      subject: 'English Literature & Grammar',
      experience: 6,
      rating: 4.9,
      reviews: 212,
      hourlyRate: 400,
      avatar: '👩‍🏫',
      location: 'Mumbai'
    },
    {
      id: 4,
      name: 'Amit Patel',
      subject: 'Chemistry (CBSE/ICSE)',
      experience: 9,
      rating: 4.8,
      reviews: 187,
      hourlyRate: 550,
      avatar: '👨‍🏫',
      location: 'Ahmedabad'
    },
    {
      id: 5,
      name: 'Anjali Singh',
      subject: 'Biology (Medical Entrance)',
      experience: 7,
      rating: 4.9,
      reviews: 234,
      hourlyRate: 500,
      avatar: '👩‍🏫',
      location: 'Chennai'
    },
    {
      id: 6,
      name: 'Vikram Desai',
      subject: 'Computer Science (CBSE/ICSE)',
      experience: 11,
      rating: 4.9,
      reviews: 256,
      hourlyRate: 600,
      avatar: '👨‍💻',
      location: 'Pune'
    },
    {
      id: 7,
      name: 'Diya Verma',
      subject: 'Hindi (CBSE/State Board)',
      experience: 5,
      rating: 4.8,
      reviews: 176,
      hourlyRate: 350,
      avatar: '👩‍🏫',
      location: 'Lucknow'
    },
    {
      id: 8,
      name: 'Arjun Kapoor',
      subject: 'Social Studies (ICSE)',
      experience: 8,
      rating: 4.9,
      reviews: 220,
      hourlyRate: 400,
      avatar: '👨‍🏫',
      location: 'Kolkata'
    },
    {
      id: 9,
      name: 'Kavya Nair',
      subject: 'Commerce (Accounting/Economics)',
      experience: 9,
      rating: 4.8,
      reviews: 198,
      hourlyRate: 500,
      avatar: '👩‍💼',
      location: 'Kochi'
    },
    {
      id: 10,
      name: 'Nikhil Iyer',
      subject: 'Coding & Web Development',
      experience: 6,
      rating: 4.9,
      reviews: 267,
      hourlyRate: 700,
      avatar: '💻',
      location: 'Hyderabad'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTutors(dummyTutors);
    setFilteredTutors(dummyTutors);
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = tutors;

    if (searchTerm) {
      filtered = filtered.filter(tutor =>
        tutor.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (subjectFilter) {
      filtered = filtered.filter(tutor =>
        tutor.subject.toLowerCase() === subjectFilter.toLowerCase()
      );
    }

    setFilteredTutors(filtered);
  }, [searchTerm, subjectFilter, tutors]);

  const subjects = [...new Set(tutors.map(t => t.subject))].sort();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-primary py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-5xl font-bold text-white mb-4">Find Your Perfect Indian Tutor</h1>
          <p className="text-blue-100 text-xl max-w-2xl">
            Browse certified tutors across India preparing students for CBSE, ICSE, JEE, NEET and more
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-20 z-40 bg-white/95 backdrop-blur-md shadow-lg py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-2">
            <FiFilter className="text-gray-600" size={20} />
            <span className="font-semibold text-gray-700">Filter & Search</span>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search Bar */}
            <div className="md:col-span-2 relative">
              <FiSearch className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search tutors by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-modern w-full pl-12"
              />
            </div>

            {/* Subject Filter */}
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="input-modern"
            >
              <option value="">All Subjects</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Tutors Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
              <p className="text-gray-600 text-lg mt-4">Loading tutors...</p>
            </div>
          ) : filteredTutors.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-xl">No tutors found matching your criteria.</p>
              <p className="text-gray-400 mt-2">Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">
                  Available Tutors <span className="text-blue-600">({filteredTutors.length})</span>
                </h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredTutors.map((tutor) => (
                  <TutorCard key={tutor.id} tutor={tutor} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default TutorsPage;
