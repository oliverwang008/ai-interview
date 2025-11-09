'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaRobot, FaCheckCircle, FaUsers, FaLightbulb, FaFileAlt } from 'react-icons/fa';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';
import { FaChevronDown } from 'react-icons/fa';
import Head from 'next/head';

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
    <>
      <Head>
        {/* Core SEO */}
        <title>AIOffer.me | AI Resume & Interview Assistant</title>
        <meta
          name="description"
          content="Enhance your resume and prepare for interviews with AI. Tailor resumes, practice mock interviews, and land job offers faster."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aioffer.me/" />

        {/* Social (Open Graph / Twitter) */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="AIOffer.me | AI Resume & Interview Assistant" />
        <meta
          property="og:description"
          content="From AI resume tailoring to realistic mock interviews—get job-ready faster."
        />
        <meta property="og:url" content="https://aioffer.me/" />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta property="og:site_name" content="AIOffer.me" />
        {/* Structured Data: Organization (root URL) */}
        <script
          id="org-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "AIOffer.me",
              "url": "https://aioffer.me",
              "logo": "https://aioffer.me/AIOffer-me.png",
            })
          }}
        />
        {/* FAQ JSON-LD */}
        <link rel="canonical" href="https://aioffer.me/" />
        <script
          type="application/ld+json"
          // Use a stable id to avoid duplication if Head renders multiple times
          id="home-faq-schema"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How does AIOffer.me improve my resume?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "AIOffer.me analyzes your resume and job description to identify missing keywords and improve phrasing, tailoring your resume to align with recruiter and ATS expectations."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can I generate tailored resumes for different job descriptions?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Upload multiple job descriptions and AIOffer.me will instantly create optimized versions for each one, saving time and increasing relevance."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Will my resume be ATS-friendly?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. All resumes are structured for readability and keyword alignment to perform better in Applicant Tracking Systems."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How does the AI mock interview feature work?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "After analyzing your resume and target job, the AI generates personalized questions and gives real-time feedback and sample answers."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can I practice for specific roles or industries?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. The AI tailors interview questions and answers to match the language and expectations of your target industry or role."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What’s the best way to use AIOffer.me for job preparation?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Tailor your resume for your target role first, then use the AI interview feature to practice questions for that same role, ensuring your resume and answers stay consistent."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Do I need to pay to try it?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can start for free. The Pro plan unlocks unlimited feedback, advanced tailoring, and additional insights."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is my data private and secure?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Your files are encrypted and never shared. You can delete your resume and job data anytime."
                  }
                }
              ]
            })
          }}
        />
      </Head>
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
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6 text-left">
              {[
                {
                  q: "How does AIOffer.me improve my resume?",
                  a: "Our AI analyzes your uploaded resume and compares it with job descriptions you provide. It identifies missing keywords, skills, and phrasing improvements, then rewrites and tailors your resume so it aligns with what recruiters and ATS systems are looking for."
                },
                {
                  q: "Can I generate tailored resumes for different job descriptions?",
                  a: "Yes! You can upload multiple job descriptions and the AI will instantly create a customized resume for each one — saving hours of manual editing while improving your chances of getting noticed."
                },
                {
                  q: "Will my resume be ATS-friendly?",
                  a: "Absolutely. Every tailored version is optimized for clarity, keyword balance, and proper formatting, helping your resume perform better in Applicant Tracking Systems used by most companies."
                },
                {
                  q: "How does the AI mock interview feature work?",
                  a: "After analyzing your resume and target job description, our AI interviewer generates role-specific questions and evaluates your answers. It provides structured feedback and example responses to help you improve your delivery and confidence."
                },
                {
                  q: "Can I practice for specific roles or industries?",
                  a: "Yes. Whether you’re preparing for roles in software engineering, marketing, data analytics, design, or finance, our AI adapts interview questions and sample answers to match the tone and expectations of each industry."
                },
                {
                  q: "What’s the best way to use AIOffer.me for job preparation?",
                  a: "Start by tailoring your resume for your top job targets, then use the AI interview feature to practice those exact roles. This ensures your resume and interview answers stay fully aligned."
                },
                {
                  q: "Do I need to pay to try it?",
                  a: (
                    <>
                      You can try core features for free. For unlimited AI feedback, deeper tailoring, and advanced analytics, check the{" "}
                      <span
                        onClick={() => router.push('/pricing')}
                        className="text-blue-600 hover:underline cursor-pointer"
                      >
                        Pro plan
                      </span>
                      .
                    </>
                  )
                },
                {
                  q: "Is my data private and secure?",
                  a: "Yes. All resumes and job descriptions are processed securely and never shared with third parties. You can delete your data at any time."
                },
              ].map((item, idx) => (
                <details
                  key={idx}
                  className="group border-b border-gray-200 pb-4 transition-colors duration-300"
                >
                  <summary className="flex justify-between items-center cursor-pointer text-lg font-medium text-gray-800 hover:text-blue-600">
                    {item.q}
                    <FaChevronDown className="text-blue-600 transform transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <div className="text-gray-600 mt-3 leading-relaxed">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
