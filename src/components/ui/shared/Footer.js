"use client";
import { Button } from "@/components/ui/button";
import {
  AiOutlineTwitter,
  AiOutlineInstagram,
  AiOutlineGithub,
} from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 py-10 mt-auto border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-center md:text-left">
          <div className="max-w-xs">
            <h2 className="text-2xl font-extrabold tracking-tighter text-gray-900 dark:text-white uppercase">
              Daily <span className="text-red-600">News</span>
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Building a better digital experience for everyone in Bangladesh.
            </p>
          </div>

          {/* 2. Navigation Links */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm font-medium text-gray-600 dark:text-gray-400">
            <a href="/about" className="hover:text-red-600 transition-colors">
              About Us
            </a>
            <a
              href="/services"
              className="hover:text-red-600 transition-colors"
            >
              Services
            </a>
            <a href="/contact" className="hover:text-red-600 transition-colors">
              Contact
            </a>
            <a href="/privacy" className="hover:text-red-600 transition-colors">
              Privacy Policy
            </a>
          </div>

          {/* 3. Social Media Icons */}
          <div className="flex space-x-5">
            <a
              href="https://twitter.com"
              target="_blank"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-400 transition-colors"
            >
              <AiOutlineTwitter size={24} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors"
            >
              <AiOutlineInstagram size={24} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            >
              <AiOutlineGithub size={24} />
            </a>
          </div>
        </div>

        {/* Divider Line */}
        <div className="my-8 border-t border-gray-200 dark:border-gray-700" />

        {/* Bottom Section: Copyright & Subscription */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-500 order-2 lg:order-1">
            &copy; 2026 Daily News BD. All rights reserved.
          </p>

          {/* Subscribe Form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md lg:order-2"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 text-sm border rounded-md outline-none bg-white dark:bg-gray-900 focus:ring-2 focus:ring-red-500 dark:border-gray-700 transition-all"
              required
            />
            <Button
              type="submit"
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
