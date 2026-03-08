import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top: brand + links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
                <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2 7L5.5 10.5L12 3.5"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-bold text-white text-base">
                AIOffer<span className="text-indigo-400">.me</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs text-slate-400">
              Your AI-powered career toolkit. Tailor your resume to any job and
              practice real interviews — all in one place.
            </p>
            <a
              href="mailto:support@olitech.org"
              className="inline-block mt-4 text-xs text-slate-500 hover:text-indigo-400 transition-colors"
            >
              support@olitech.org
            </a>
          </div>

          {/* Product */}
          <div>
            <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4">
              Product
            </p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Mock Interview', href: '/interview-ready' },
                { label: 'AI Resume', href: '/ai-resume' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Blog', href: '/blog' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4">
              Company
            </p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About Us', href: '/about-us' },
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Contact', href: 'mailto:support@olitech.org', external: true },
              ].map(({ label, href, external }) => (
                <li key={label}>
                  {external ? (
                    <a href={href} className="hover:text-white transition-colors">
                      {label}
                    </a>
                  ) : (
                    <Link href={href} className="hover:text-white transition-colors">
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            © {year} OliTech. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Built to help you land your next offer.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
