'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaRobot, FaCheckCircle, FaUsers, FaLightbulb } from 'react-icons/fa'; // Example icons
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';
import { FaChevronDown } from 'react-icons/fa';
import Head from "next/head";

const InterviewHomePage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'homepage_view_interview');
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

  const tryIt = () => {
    if (analytics) {
      logEvent(analytics, 'tryit_interview');
    }
    if (user) {
      router.push('/interview-ready');
    } else {
      router.push('/login');
    }
  }

  return (
    <>
      <Head>
        {/* Core SEO */}
        <title>AI Mock Interview Practice | AIOffer.me</title>
        <meta
          name="description"
          content="Prepare for your next job interview with AI. Get personalized, role-specific mock questions and feedback based on your resume and job description."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://aioffer.me/ai-interview" />

        {/* Open Graph / Twitter */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="AI Mock Interview Practice | AIOffer.me" />
        <meta
          property="og:description"
          content="Ace your interviews with AI-powered mock practice tailored to your resume and job description."
        />
        <meta property="og:url" content="https://aioffer.me/ai-interview" />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta property="og:site_name" content="AIOffer.me" />

        {/* Structured Data: Organization */}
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

        {/* Structured Data: FAQPage */}
        <script
          id="interview-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "url": "https://aioffer.me/ai-interview",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How does AIOffer.me generate interview questions?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The AI analyzes your uploaded resume and job description to create realistic, role-specific interview questions that reflect real recruiter prompts."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Can I practice for any job or industry?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. It works across all industries—tech, marketing, data, finance, and more—tailoring each session to the language of your target field."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Do I need to create an account to try it?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can try AIOffer.me for free. Creating an account unlocks saved sessions, personalized feedback, and resume integration."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is my resume data secure?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Uploaded documents are encrypted and never shared. AIOffer.me complies with modern cloud security standards."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How is AIOffer.me different from ChatGPT or other AI tools?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Unlike general chatbots, AIOffer.me is purpose-built for interview prep—combining job-specific question generation, feedback, and progress tracking."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How much does it cost to use AIOffer.me?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can start for free. The Pro plan unlocks unlimited mock sessions, AI feedback, and resume enhancement features."
                  }
                }
              ]
            })
          }}
        />
      </Head>
      <div className="bg-gradient-to-br from-blue-100 to-purple-100 min-h-screen flex flex-col">
        <header className="p-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800" hidden>AI Interview Practice</h1>
        </header>

        <main className="flex-grow flex items-center justify-center p-8">
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
              Ace Your Job Interviews with AI-Powered Practice
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              AIOffer.me provides personalized mock interviews based on your resume and job descriptions, helping you prepare like never before.
            </p>
            <button
              onClick={tryIt} // Replace with your function page route
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
            >
              Start AI Interview
            </button>
          </div>
        </main>

        <section className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                <h2 className="text-3xl font-semibold text-gray-800 mb-6">Unlock Your Interview Potential</h2>
                <p className="text-lg text-gray-700 mb-8">
                  With AIOffer.me, you will gain the confidence and skills needed to excel in your next interview. Start practicing today!
                </p>
                <button
                  onClick={() => router.push('/pricing')} // Replace with your pricing page route
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
                >
                  View Pricing
                </button>
              </div>
              <div className="flex justify-center">
                <FaLightbulb className="text-8xl text-blue-500" />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6 text-left">
              {[
                {
                  q: "How does AIOffer.me generate interview questions?",
                  a: "Our AI analyzes both your uploaded resume and the job description you provide. It then tailors realistic, role-specific interview questions that mirror what recruiters and hiring managers actually ask."
                },
                {
                  q: "Can I practice for any job or industry?",
                  a: "Yes! AIOffer.me works for every industry—from software engineering to marketing, data analysis, finance, and more. You can paste any job description to get personalized mock questions."
                },
                {
                  q: "Do I need to create an account to try it?",
                  a: "You can preview the experience for free, but signing up lets you save sessions, upload your resume, and access advanced AI feedback tailored to your answers."
                },
                {
                  q: "Is my resume data secure?",
                  a: "Absolutely. Your uploaded documents are processed securely and never shared with third parties. We comply with data-privacy best practices similar to those used by major cloud services."
                },
                {
                  q: "How is AIOffer.me different from ChatGPT or other AI tools?",
                  a: "Unlike general AI chat tools, AIOffer.me is purpose-built for interview preparation. It combines resume analysis, job-specific question generation, and structured feedback to help you practice more effectively and track improvement over time."
                },
                {
                  q: "How much does it cost to use AIOffer.me?",
                  a: (
                    <>
                      You can start for free. Pro users unlock unlimited AI feedback, detailed performance reports,
                      and resume enhancement features. Visit our{" "}
                      <span
                        onClick={() => router.push('/pricing')}
                        className="text-blue-600 hover:underline cursor-pointer"
                      >
                        Pricing page
                      </span>{" "}
                      for details.
                    </>
                  )
                },
              ].map((item, index) => (
                <details
                  key={index}
                  className="group border-b border-gray-200 pb-4 transition duration-300"
                >
                  <summary className="flex justify-between items-center cursor-pointer text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors">
                    {item.q}
                    <FaChevronDown className="text-blue-600 transform transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="text-gray-600 mt-3 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default InterviewHomePage;