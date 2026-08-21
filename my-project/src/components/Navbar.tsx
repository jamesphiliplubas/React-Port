import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl">
      <div className="bg-white rounded-full px-6 py-3 shadow-lg flex items-center justify-between">
        {/* Brand / Logo */}
        <a href="#" className="text-xl font-bold text-indigo-600 tracking-tight">
          MyPortfolio
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-700 text-sm">
          <a href="#about" className="hover:text-indigo-600 transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-indigo-600 transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-indigo-600 transition-colors">
            Contact
          </a>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-700 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-2 bg-white rounded-2xl p-4 shadow-xl flex flex-col items-center gap-4 text-slate-700 font-medium text-sm">
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="hover:text-indigo-600 transition-colors"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={() => setIsOpen(false)}
            className="hover:text-indigo-600 transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="hover:text-indigo-600 transition-colors"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}