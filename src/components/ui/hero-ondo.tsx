"use client";

import { useState } from "react";
import { ArrowRight, Menu, X, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const HeroOndo = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100 pb-8">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-gray-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-40 w-80 h-80 bg-gray-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-20 w-80 h-80 bg-gray-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content container */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="container mx-auto flex items-center justify-between px-4 py-4 mt-6">
          <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black text-white">
              <span className="font-bold text-lg">O</span>
            </div>
            <span className="ml-3 text-xl font-semibold text-gray-900">Ondo Global Markets Directory</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href="https://ondo.finance/global-markets"
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 rounded-lg border border-gray-300 px-6 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
            >
              Learn More
            </a>
            <a
              href="https://app.ondo.finance"
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 rounded-lg bg-black px-6 text-sm font-medium text-white hover:bg-gray-800 transition-colors flex items-center"
            >
              Launch App
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Toggle menu</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-900" />
            ) : (
              <Menu className="h-6 w-6 text-gray-900" />
            )}
          </button>
        </nav>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 flex flex-col p-4 bg-white md:hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black text-white">
                    <span className="font-bold text-lg">O</span>
                  </div>
                  <span className="ml-3 text-xl font-semibold text-gray-900">
                    Ondo Global Markets Directory
                  </span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="h-6 w-6 text-gray-900" />
                </button>
              </div>
              <div className="mt-8 flex flex-col space-y-4">
                <a
                  href="https://ondo.finance/global-markets"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-11 rounded-lg border border-gray-300 px-6 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Learn More
                </a>
                <a
                  href="https://app.ondo.finance"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-11 rounded-lg bg-black px-6 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Launch App
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Badge */}
        <div className="mx-auto mt-8 flex max-w-fit items-center justify-center space-x-2 rounded-full bg-gray-100 px-4 py-2 border border-gray-200">
          <TrendingUp className="h-4 w-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">
            103 Tokenized Stocks Available
          </span>
        </div>

        {/* Hero section */}
        <div className="container mx-auto mt-12 px-4 text-center">
          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight text-gray-900 md:text-6xl lg:text-7xl">
            Tokenized Stocks
            <span className="block text-gray-500">On-Chain Directory</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Access verified contract addresses for all tokenized stocks on Ondo Finance. 
            View contracts, explore on Etherscan, and trade on the platform.
          </p>

        </div>
      </div>
    </div>
  );
};

function NavItem({ label }: { label: string }) {
  return (
    <div className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">
      {label}
    </div>
  );
}

function MobileNavItem({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-200 pb-2 text-lg text-gray-900">
      <span>{label}</span>
      <ArrowRight className="h-4 w-4 text-gray-400" />
    </div>
  );
}

export { HeroOndo };