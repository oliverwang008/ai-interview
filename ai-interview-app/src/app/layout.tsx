// src/app/layout.tsx
'use client';
import './globals.css';
import { ReactNode, useState, useEffect, Fragment } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import Link from 'next/link';
import { Dialog, Transition } from '@headlessui/react';
import { usePathname, useRouter } from 'next/navigation';
import LogoutDialog from '@/components/LogoutDialog';
import Footer from '@/components/Footer';

export default function RootLayout({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
      return () => unsubscribe();
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 6);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    if (auth) {
      try {
        await signOut(auth);
        setIsDrawerOpen(false);
        router.push('/logout');
      } catch (error) {
        console.error('Logout error:', error);
      } finally {
        setIsLogoutDialogOpen(false);
      }
    }
  };

  const toggleDrawer = () => setIsDrawerOpen((prev) => !prev);

  const isInterviewPath =
    pathname === '/interview-information' ||
    pathname === '/interview-ready' ||
    pathname === '/ai-interview';

  const isResumePath =
    pathname === '/ai-resume' ||
    pathname === '/resume-information' ||
    pathname === '/resume-builder' ||
    pathname === '/resume-home';

  const isPricingPath = pathname === '/pricing';
  const isProfilePath = pathname === '/profile';
  const isBlogPath = pathname?.startsWith('/blog');

  const navLink = (active: boolean) =>
    `relative text-sm font-medium transition-colors duration-150 pb-0.5 ${
      active
        ? 'text-indigo-600 nav-active-underline'
        : 'text-slate-600 hover:text-slate-900'
    }`;

  const navItems = [
    {
      label: 'Mock Interview',
      href: user ? '/interview-ready' : '/login',
      active: isInterviewPath,
    },
    {
      label: 'AI Resume',
      href: user ? '/ai-resume' : '/login',
      active: isResumePath,
    },
    { label: 'Pricing', href: '/pricing', active: isPricingPath },
    { label: 'Blog', href: '/blog', active: isBlogPath },
    ...(user ? [{ label: 'Profile', href: '/profile', active: isProfilePath }] : []),
  ];

  return (
    <html lang="en">
      <head>
        <title>AIOffer.me | AI Resume Builder & Mock Interview Coach</title>
        <meta
          name="description"
          content="AIOffer.me helps job seekers tailor their resume to any job description and practice realistic AI-powered mock interviews — all in one place."
        />
        <meta
          name="keywords"
          content="AI Interview, AI Mock Interview, Mock Interview, Interview Preparation, AI Resume Builder, ATS Resume, Interview Coach, Job Search AI"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="app-version" content="0.0.0" />

        {/* Default Open Graph */}
        <meta property="og:site_name" content="AIOffer.me" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://aioffer.me/AIOffer-me.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Default Twitter Card — pages override title/description */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@AIOfferme" />
        <meta name="twitter:image" content="https://aioffer.me/AIOffer-me.png" />
      </head>
      <body className="bg-white">
        {/* ── Navigation ── */}
        <nav
          className={`w-full bg-white/90 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 ${
            isScrolled
              ? 'shadow-[0_1px_16px_rgba(15,23,42,0.07)] border-b border-slate-100'
              : 'border-b border-slate-100/60'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0 group">
              <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-indigo-700 transition-colors">
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2 7L5.5 10.5L12 3.5"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-bold text-[1.1rem] tracking-tight text-slate-900">
                AIOffer<span className="text-indigo-600">.me</span>
              </span>
            </Link>

            {/* Center links — desktop */}
            <div className="hidden lg:flex items-center gap-7">
              {navItems.map(({ label, href, active }) => (
                <Link key={label} href={href} className={navLink(active)}>
                  {label}
                </Link>
              ))}
            </div>

            {/* Right — desktop auth */}
            <div className="hidden lg:flex items-center gap-3">
              {!user ? (
                <>
                  <button
                    onClick={() => router.push('/login')}
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    Log in
                  </button>
                  <button
                    onClick={() => router.push('/login')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2 px-5 rounded-full shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    Get Started Free →
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-4">
                  {user.email && (
                    <span className="text-xs text-slate-400 max-w-[180px] truncate">
                      {user.email}
                    </span>
                  )}
                  <button
                    onClick={() => setIsLogoutDialogOpen(true)}
                    className="text-xs font-medium text-slate-500 hover:text-red-500 transition-colors"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={toggleDrawer}
              className="lg:hidden p-2 -mr-1 text-slate-700 hover:text-slate-900 transition-colors"
              aria-label="Open navigation menu"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </nav>

        {/* ── Mobile drawer ── */}
        <Transition appear show={isDrawerOpen} as={Fragment}>
          <Dialog as="div" className="relative z-40 lg:hidden" onClose={toggleDrawer}>
            {/* Backdrop */}
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" />
            </Transition.Child>

            {/* Drawer panel */}
            <Transition.Child
              as={Fragment}
              enter="transform transition ease-in-out duration-300"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transform transition ease-in-out duration-250"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <Dialog.Panel className="fixed inset-y-0 right-0 w-72 bg-white shadow-2xl flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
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
                    <span className="font-bold text-slate-900">
                      AIOffer<span className="text-indigo-600">.me</span>
                    </span>
                  </div>
                  <button
                    onClick={toggleDrawer}
                    className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                    aria-label="Close menu"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Nav links */}
                <div className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
                  {navItems.map(({ label, href, active }) => (
                    <Link
                      key={label}
                      href={href}
                      onClick={toggleDrawer}
                      className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        active
                          ? 'bg-indigo-50 text-indigo-600'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {label}
                    </Link>
                  ))}
                </div>

                {/* Footer CTA */}
                <div className="px-4 py-4 border-t border-slate-100 space-y-2">
                  {!user ? (
                    <>
                      <button
                        onClick={() => {
                          toggleDrawer();
                          router.push('/login');
                        }}
                        className="w-full text-center text-sm font-medium text-slate-600 hover:text-slate-900 py-2 transition-colors"
                      >
                        Log in
                      </button>
                      <button
                        onClick={() => {
                          toggleDrawer();
                          router.push('/login');
                        }}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-full text-sm transition-colors"
                      >
                        Get Started Free
                      </button>
                    </>
                  ) : (
                    <>
                      {user.email && (
                        <p className="text-xs text-slate-400 truncate px-1 pb-1">
                          {user.email}
                        </p>
                      )}
                      <button
                        onClick={() => {
                          toggleDrawer();
                          setIsLogoutDialogOpen(true);
                        }}
                        className="w-full text-left text-sm font-medium text-red-500 hover:text-red-600 px-1 py-2 transition-colors"
                      >
                        Log out
                      </button>
                    </>
                  )}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </Dialog>
        </Transition>

        <main className="mx-auto bg-white min-h-screen">{children}</main>

        <LogoutDialog
          isOpen={isLogoutDialogOpen}
          onClose={() => setIsLogoutDialogOpen(false)}
          onConfirm={handleLogout}
        />
        <Footer />
      </body>
    </html>
  );
}
