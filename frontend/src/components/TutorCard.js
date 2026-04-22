import React from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiBook, FiBriefcase, FiArrowRight, FiMapPin } from 'react-icons/fi';

const TutorCard = ({ tutor }) => {
  return (
    <div className="card-modern group">
      {/* Avatar Section */}
      <div className="relative h-40 bg-gradient-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10"></div>
        <div className="h-full flex items-center justify-center">
          <div className="text-7xl transform group-hover:scale-110 transition duration-300">{tutor.avatar}</div>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`badge ${
            tutor.rating >= 4.5 ? 'badge-success' : tutor.rating >= 4 ? 'badge-warning' : 'badge-primary'
          }`}>
            ⭐ {tutor.rating}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Name */}
        <h3 className="text-2xl font-bold text-gray-800 mb-1">{tutor.name}</h3>
        
        {/* Subject Badge */}
        <div className="mb-4">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
            {tutor.subject}
          </span>
        </div>

        {/* Details */}
        <div className="space-y-3 mb-6">
          {/* Location */}
          <div className="flex items-center text-gray-600">
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center mr-3">
              <FiMapPin className="text-red-600" size={16} />
            </div>
            <span className="text-sm">{tutor.location}</span>
          </div>

          {/* Experience */}
          <div className="flex items-center text-gray-600">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center mr-3">
              <FiBriefcase className="text-blue-600" size={16} />
            </div>
            <span className="text-sm">{tutor.experience} years experience</span>
          </div>

          {/* Reviews */}
          <div className="flex items-center text-gray-600">
            <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center mr-3">
              <FiStar className="text-yellow-500" size={16} />
            </div>
            <span className="text-sm font-medium">{tutor.reviews} reviews</span>
          </div>

          {/* Subject Icon */}
          <div className="flex items-center text-gray-600">
            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center mr-3">
              <FiBook className="text-purple-600" size={16} />
            </div>
            <span className="text-sm">Expert Instructor</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 my-4"></div>

        {/* Price and Button */}
        <div className="flex justify-between items-center">
          <div>
            <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ₹{tutor.hourlyRate}
            </p>
            <p className="text-gray-500 text-xs">per hour</p>
          </div>
          <Link
            to={`/booking/${tutor.id}`}
            className="btn-primary flex items-center space-x-2 group/btn"
          >
            <span>Book Now</span>
            <FiArrowRight className="group-hover/btn:translate-x-1 transition" size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TutorCard;
