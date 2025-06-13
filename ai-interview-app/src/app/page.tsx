'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaRobot, FaCheckCircle, FaUsers, FaLightbulb, FaFileAlt } from 'react-icons/fa';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';

const HomePage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [showTryItFreeDialog, setShowTryItFreeDialog] = useState(false);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'homepage_view');
    }
  }, []);

  useEffect(() => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });

      return () => unsubscribe();
    }
  }, []);

  const goToResume = () => {
    if (analytics) {
      logEvent(analytics, 'home_enhance_resume');
    }
    router.push('/resume-information');
  };

  const goToInterview = () => {
    if (analytics) {
      logEvent(analytics, 'home_mock_interview');
    }
    router.push('/interview-ready');
  };

  const goToLogin = () => {
    if (analytics) {
      logEvent(analytics, 'tryit_login');
    }
    router.push('/login');
  };

  const handleTryItFreeClick = () => {
    if (user) {
      // If user is logged in, show the dialog to choose service
      setShowTryItFreeDialog(true);
      if (analytics) {
        logEvent(analytics, 'tryit_free_dialog_shown');
      }
    } else {
      // If user is not logged in, go to login page (existing behavior)
      goToLogin();
    }
  };

  const handleDialogSelection = (type: 'resume' | 'interview') => {
    setShowTryItFreeDialog(false); // Close the dialog
    if (analytics) {
      logEvent(analytics, `tryit_free_selected_${type}`);
    }
    if (type === 'resume') {
      router.push('/resume-information');
    } else {
      router.push('/interview-ready');
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-100 to-purple-100 min-h-screen flex flex-col">
      <header className="p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800" hidden>AI Resume + Interview Assistant</h1>
      </header>

      <main className="flex-grow flex items-center justify-center mb-8 ml-12 mr-12">
        <div className="max-w-4xl text-center">
          <h1 className="text-4xl leading-10 font-extrabold text-gray-900 mb-6">
            Power Your Entire Job Application with AI
          </h1>
          <p className="text-lg text-gray-700 mb-8">
            From resume enhancement to mock interviews, AIOffer.me helps you tailor applications and practice with confidence — all powered by AI.
          </p>
          {user ? (
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <button
                onClick={goToResume}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
              >
                Enhance My Resume
              </button>
              <button
                onClick={goToInterview}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
              >
                Start Mock Interview
              </button>
            </div>
          ) : (
            <button
              onClick={goToLogin}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
            >
              Try It Free!
            </button>
          )}
        </div>
      </main>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <FaFileAlt className="text-4xl text-yellow-600 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">AI Resume Tailoring</h3>
              <p className="text-gray-600">Upload your resume and job descriptions to instantly receive tailored versions — ready to send.</p>
            </div>
            <div className="text-center">
              <FaRobot className="text-4xl text-blue-600 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Your Exclusive AI Interviewer</h3>
              <p className="text-gray-600">Our AI interviewer analyzes your resume and job description to generate relevant interview questions.</p>
            </div>
            <div className="text-center">
              <FaCheckCircle className="text-4xl text-green-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Strategic Sample Answers</h3>
              <p className="text-gray-600">Discover strategic sample answers that demonstrate effective interview techniques.</p>
            </div>
            <div className="text-center">
              <FaUsers className="text-4xl text-purple-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Real-Feel Interview Practice</h3>
              <p className="text-gray-600">Experience the closest thing to a real interview, conveniently from any device.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-semibold text-gray-800 mb-6">End-to-End Support for Your Job Hunt</h2>
              <p className="text-lg text-gray-700 mb-8">
                {"Whether you're applying for your first job or your next big leap, AIOffer.me enhances your resume and prepares you for interviews — all in one place."}
              </p>
              <button
                onClick={handleTryItFreeClick}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
              >
                Try It Free
              </button>
            </div>
            <div className="flex justify-center">
              <FaLightbulb className="text-8xl text-blue-500" />
            </div>
          </div>
        </div>
      </section>
      
      {showTryItFreeDialog && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl text-center max-w-sm mx-4">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">What would you like to try?</h3>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => handleDialogSelection('interview')}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
              >
                Try Mock Interview
              </button>
              <button
                onClick={() => handleDialogSelection('resume')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
              >
                Try AI Resume
              </button>
              <button
                onClick={() => setShowTryItFreeDialog(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-full text-md transition duration-300 mt-4"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
