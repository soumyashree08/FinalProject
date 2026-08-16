import React from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaInfoCircle,
  FaTags,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 pt-5">

      <div className="max-w-7xl mx-auto">

        <div
          className="flex items-center justify-between
          px-5 md:px-7 py-4
          rounded-2xl
          bg-white
          backdrop-blur-2xl
          border border-white/10
          shadow-[0_10px_40px_rgba(0,0,0,0.4)]"
        >

          {/* LOGO */}
          <a
            href="/"
            className="flex items-center gap-2 group"
          >
            <div
              className="w-9 h-9 rounded-lg bg-slate-400
              flex items-center justify-center
              group-hover:bg-emerald-400 transition duration-300"
            >
              <span className="text-black font-black text-lg">
                D
              </span>
            </div>

            <span className="text-xl md:text-2xl font-bold text-black tracking-wide">
              Dev<span className="text-emerald-400">Stack</span>
            </span>
          </a>


          {/* NAVIGATION */}
          <div className="hidden md:flex items-center gap-2">

            <a
              href="/"
              className="flex items-center gap-2 px-4 py-2 rounded-lg
              text-black hover:text-blue-600 hover:bg-white/10
              transition duration-300"
            >
              <FaHome className="text-sm" />
              Home
            </a>

            <a
              href="#about"
              className="flex items-center gap-2 px-4 py-2 rounded-lg
              text-black hover:text-blue-600 hover:bg-white/10
              transition duration-300"
            >
              <FaInfoCircle className="text-sm" />
              About
            </a>

            <a
              href="#pricing"
              className="flex items-center gap-2 px-4 py-2 rounded-lg
              text-black hover:text-blue-600 hover:bg-white/10
              transition duration-300"
            >
              <FaTags className="text-sm" />
              Pricing
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 px-4 py-2 rounded-lg
              text-black hover:text-blue-600 hover:bg-white/10
              transition duration-300"
            >
              <FaEnvelope className="text-sm" />
              Contact
            </a>

          </div>


          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3">

            <Link
              to="/login"
              className="hidden sm:block px-4 py-2 text-black
              hover:text-blue-600 hover:bg-white/10"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="group flex items-center gap-2
              bg-white text-black
              px-5 py-2.5
              rounded-xl
              font-semibold
              hover:bg-emerald-400
              transition duration-300"
            >
              Get Started

              <FaArrowRight
                className="text-sm group-hover:translate-x-1
                transition-transform duration-300"
              />
            </Link>

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;