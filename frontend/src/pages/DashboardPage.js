import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiCheckCircle, FiMessageSquare, FiCalendar } from 'react-icons/fi';
import axios from 'axios';

const DashboardPage = () => {
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [completedSessions, setCompletedSessions] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dummy data for demonstration
  useEffect(() => {
    const dummyUpcoming = [
      {
        id: 1,
        tutorName: 'Priya Sharma',
        subject: 'Mathematics (CBSE)',
        date: '2024-03-30',
        time: '10:00',
        duration: 1,
        tutorAvatar: '👩‍🏫'
      },
      {
        id: 2,
        tutorName: 'Rajesh Kumar',
        subject: 'Physics (JEE)',
        date: '2024-04-02',
        time: '14:30',
        duration: 1.5,
        tutorAvatar: '👨‍🏫'
      }
    ];

    const dummyCompleted = [
      {
        id: 3,
        tutorName: 'Kajal Verma',
        subject: 'English Literature (ICSE)',
        date: '2024-03-20',
        time: '11:00',
        duration: 1,
        tutorAvatar: '👩‍🏫',
        hasFeedback: false
      },
      {
        id: 4,
        tutorName: 'Amit Patel',
        subject: 'Chemistry (NEET)',
        date: '2024-03-15',
        time: '15:00',
        duration: 2,
        tutorAvatar: '👨‍🏫',
        hasFeedback: true
      }
    ];

    const dummyFeedback = [
      {
        id: 1,
        tutorName: 'Amit Patel',
        subject: 'Chemistry (NEET)',
        rating: 5,
        comment: 'Excellent teaching style, very helpful for exam preparation!',
        date: '2024-03-15'
      },
      {
        id: 2,
        tutorName: 'Priya Sharma',
        subject: 'Mathematics (CBSE)',
        rating: 4,
        comment: 'Great explanation of board exam concepts',
        date: '2024-03-10'
      }
    ];

    setUpcomingSessions(dummyUpcoming);
    setCompletedSessions(dummyCompleted);
    setFeedbackList(dummyFeedback);
    setLoading(false);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">Your Learning Dashboard</h1>
          <p className="text-gray-600">Manage your tutoring sessions, track progress, and share feedback about your learning experience</p>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">Loading your dashboard...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            {/* Stats Cards */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Upcoming Sessions</p>
                  <p className="text-3xl font-bold text-blue-600">{upcomingSessions.length}</p>
                </div>
                <FiClock className="text-4xl text-blue-600" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Completed Sessions</p>
                  <p className="text-3xl font-bold text-green-600">{completedSessions.length}</p>
                </div>
                <FiCheckCircle className="text-4xl text-green-600" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Feedback Given</p>
                  <p className="text-3xl font-bold text-purple-600">{feedbackList.length}</p>
                </div>
                <FiMessageSquare className="text-4xl text-purple-600" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Hours</p>
                  <p className="text-3xl font-bold text-orange-600">
                    {(upcomingSessions.reduce((sum, s) => sum + s.duration, 0) +
                      completedSessions.reduce((sum, s) => sum + s.duration, 0)).toFixed(1)}
                  </p>
                </div>
                <FiCalendar className="text-4xl text-orange-600" />
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upcoming Sessions */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Upcoming Sessions</h2>
            {upcomingSessions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">No upcoming sessions scheduled</p>
                <Link
                  to="/tutors"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
                >
                  Book a Session
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingSessions.map((session) => (
                  <div
                    key={session.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-600 transition"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="text-3xl">{session.tutorAvatar}</div>
                        <div>
                          <h3 className="font-bold text-gray-800">{session.tutorName}</h3>
                          <p className="text-gray-600 text-sm">{session.subject}</p>
                          <p className="text-blue-600 text-sm font-semibold mt-1">
                            {new Date(session.date).toLocaleDateString()} at {session.time}
                          </p>
                          <p className="text-gray-500 text-xs">{session.duration} hour(s)</p>
                        </div>
                      </div>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition">
                        Join
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Completed Sessions */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Completed Sessions</h2>
            {completedSessions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600">No completed sessions yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {completedSessions.map((session) => (
                  <div
                    key={session.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-green-600 transition"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="text-3xl">{session.tutorAvatar}</div>
                        <div>
                          <h3 className="font-bold text-gray-800">{session.tutorName}</h3>
                          <p className="text-gray-600 text-sm">{session.subject}</p>
                          <p className="text-gray-500 text-sm">
                            {new Date(session.date).toLocaleDateString()}
                          </p>
                          <p className="text-gray-500 text-xs">{session.duration} hour(s)</p>
                        </div>
                      </div>
                      {!session.hasFeedback && (
                        <Link
                          to={`/feedback/${session.id}`}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition"
                        >
                          Give Feedback
                        </Link>
                      )}
                      {session.hasFeedback && (
                        <span className="text-green-600 text-sm font-semibold">✓ Reviewed</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Feedback History */}
        <section className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Feedback History</h2>
          {feedbackList.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No feedback submitted yet</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {feedbackList.map((feedback) => (
                <div
                  key={feedback.id}
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-gray-800">{feedback.tutorName}</h3>
                      <p className="text-gray-600 text-sm">{feedback.subject}</p>
                    </div>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < feedback.rating ? '★' : '☆'}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3">{feedback.comment}</p>
                  <p className="text-gray-500 text-xs">
                    {new Date(feedback.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default DashboardPage;
