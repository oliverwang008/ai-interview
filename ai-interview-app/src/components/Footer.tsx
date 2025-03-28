import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="p-4 text-gray-600">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="mb-2 md:hidden">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} OliTech
            </p>
            <p className="text-sm text-gray-600">
                Your AI Interview Coach
            </p>
            <p className="text-sm text-gray-600">All Rights Reserved</p>
          </div>
          <div className="mb-2 hidden md:block">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} OliTech | Your AI Interview Coach | All Rights Reserved
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-4">
            <Link href="https://www.facebook.com/profile.php?id=61569451704433" className="text-blue-500 hover:underline">
              About Us
            </Link>
            <span className="hidden md:inline">|</span>
            <a
              href="mailto:support@olitech.org"
              className="text-blue-500 hover:underline"
            >
              Contact: support@olitech.org
            </a>
            <span className="hidden md:inline">|</span>
            <Link
              href="https://www.facebook.com/profile.php?id=61569451704433"
              className="text-blue-500 hover:underline"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;