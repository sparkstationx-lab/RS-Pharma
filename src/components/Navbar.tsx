import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Activity, ChevronRight } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  // Handle sticky styling and scroll progress
  useEffect(() => {
    const handleScroll = () => {
      // Sticky check
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Progress bar calculation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-lg shadow-sm border-b border-slate-100/80 py-3"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              id="logo-brand-link"
              to="/"
              className="flex items-center gap-3 group cursor-pointer"
            >
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 10 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-blue-500 flex items-center justify-center text-white shadow-md shadow-primary/20 group-hover:from-primary-hover group-hover:to-blue-600 transition-all duration-300"
              >
                <Activity className="w-5 h-5 animate-pulse" />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight text-slate-900 group-hover:text-primary transition-colors duration-300">
                  RS Pharma
                </span>
                <span className="text-[10px] text-slate-500 font-bold tracking-wider uppercase -mt-0.5">
                  Healthcare Distribution
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-100/60 p-1.5 rounded-full border border-slate-200/50">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  id={`nav-link-${item.name.toLowerCase()}`}
                  to={item.path}
                  className={`relative px-5 py-2 text-sm font-semibold tracking-wide rounded-full transition-all duration-300 ${
                    isActive(item.path)
                      ? "text-primary font-bold shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white rounded-full border border-slate-200/50 shadow-xs"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Call Now Action Button */}
            <div className="hidden md:flex items-center">
              <motion.a
                id="navbar-call-now-button"
                href="tel:+15550192834"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 bg-gradient-to-r from-primary to-blue-600 hover:from-primary-hover hover:to-blue-700 text-white rounded-full text-xs font-bold shadow-sm hover:shadow-md hover:shadow-primary/10 transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl text-slate-600 hover:text-primary hover:bg-slate-100/80 transition-all duration-200 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-100 overflow-hidden shadow-xl"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center justify-between px-5 py-3.5 rounded-2xl text-base font-bold transition-all duration-300 ${
                      isActive(item.path)
                        ? "bg-blue-50 text-primary shadow-xs"
                        : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isActive(item.path) ? "translate-x-1" : "opacity-0"}`} />
                  </Link>
                ))}
                <div className="pt-4 px-4 border-t border-slate-100/60">
                  <a
                    href="tel:+15550192834"
                    className="w-full py-4 bg-gradient-to-r from-primary to-blue-600 hover:from-primary-hover hover:to-blue-700 text-white rounded-2xl text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all duration-300"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now: +1 (555) 019-2834</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-slate-100 pointer-events-none">
          <div
            className="h-full bg-primary transition-all duration-100 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </nav>
    </>
  );
}
