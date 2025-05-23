'use client'
import React from 'react';
import { useRouter } from 'next/navigation';
import { analytics, logEvent } from '@/firebase';

const ResumeEnhancementLandingPage: React.FC = () => {

  const router = useRouter();

  const enhanceResume = () => {
      if (analytics) {
          logEvent(analytics, 'another_interview');
      }
      router.push('/resume-information')
  }

  return (
    <div className="flex flex-col items-center p-8 space-y-16">

      {/* Hero Section */}
      <section className="text-center max-w-4xl space-y-4">
        <h1 className="text-4xl font-bold">Save Time with AI-Powered Resume Customization</h1>
        <p className="text-lg text-gray-600">
          Tired of spending hours customizing your resume for every opportunity?
          Instantly tailor your resume for different job applications with the power of AI. Make every application stand out — without the extra work.
        </p>
        <button onClick={enhanceResume} className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700">
          Enhance My Resume
        </button>
      </section>

      {/* How It Works Section */}
      <section className="w-full max-w-5xl">
        <div className="flex flex-col md:flex-row items-center">
            <img
            src="/resume-flow.png"
            alt="How AI Enhances Your Resume"
            className="mb-10 w-full max-w-xl object-contain"
            />
            <img
            src="/resume-compare.png"
            alt="How AI Enhances Your Resume"
            className="mb-10 w-full max-w-lg object-contain"
            />
        </div>
        <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="text-5xl">📄</div>
            <h3 className="text-xl font-semibold">Upload Your Resume</h3>
            <p className="text-gray-600">Start by uploading your existing resume — no need to rewrite from scratch.</p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="text-5xl">📝</div>
            <h3 className="text-xl font-semibold">Provide Job Descriptions</h3>
            <p className="text-gray-600">Submit one or multiple job descriptions you are targeting. Our AI gets to work instantly.</p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="text-5xl">⚡</div>
            <h3 className="text-xl font-semibold">Receive Tailored Resumes</h3>
            <p className="text-gray-600">Get perfectly customized resumes for each job — saving you hours of manual editing.</p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="text-center max-w-2xl space-y-6">
        <h2 className="text-3xl font-bold">Simplify Your Job Applications</h2>
        <p className="text-lg text-gray-600">
          Stop wasting time rewriting resumes. Let our AI enhance and tailor your resume for every opportunity — faster, smarter, and effortlessly.
        </p>
        <button onClick={enhanceResume} className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700">
          Start Enhancing Now
        </button>
      </section>

    </div>
  );
};

export default ResumeEnhancementLandingPage;