import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Shield, Compass, TrendingUp, Users, Award, ShieldAlert } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const stats = [
    { value: "450M+", label: "Therapeutics Delivered", icon: TrendingUp },
    { value: "99.98%", label: "Batch Compliance Rating", icon: Award },
    { value: "48 Hrs", label: "Average Dispatch Time", icon: Compass },
    { value: "1,200+", label: "Partner Institutions", icon: Users },
  ];

  return (
    <section
      id="hero-section"
      className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-slate-50/50"
    >
      {/* Decorative Interactive Background Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.15, 1],
          x: [0, 40, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, -50, 0],
          y: [0, 20, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-indigo-200/10 rounded-full blur-3xl pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <motion.div
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tagline */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50/80 border border-blue-100/80 text-primary rounded-full text-xs font-bold tracking-wide uppercase shadow-2xs backdrop-blur-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span>FDA Registered & licensed Wholesaler</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1] font-display"
            >
              Trusted Pharmaceutical <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-600 to-indigo-600 relative inline-block">
                Distribution Partner
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              Delivering quality medicines and healthcare products with absolute reliability, integrity, and operational excellence to global clinics and healthcare providers.
            </motion.p>

            {/* Key Trust Pillars */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-2 max-w-md mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-center gap-2 bg-white/60 backdrop-blur-xs px-3 py-2 rounded-xl border border-slate-100 shadow-3xs">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Shield className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-700">Safe Supplies</span>
              </div>
              <div className="flex items-center gap-2 bg-white/60 backdrop-blur-xs px-3 py-2 rounded-xl border border-slate-100 shadow-3xs">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Compass className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-700">Strict GDP</span>
              </div>
              <div className="flex items-center gap-2 bg-white/60 backdrop-blur-xs px-3 py-2 rounded-xl border border-slate-100 shadow-3xs">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-700">FDA Verified</span>
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-blue-600 hover:from-primary-hover hover:to-blue-700 text-white rounded-xl text-sm font-bold shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 flex items-center justify-center gap-2.5 group/btn cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link
                  to="/about"
                  className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 rounded-xl text-sm font-bold shadow-xs hover:shadow-sm transition-all duration-300 text-center block cursor-pointer"
                >
                  Learn More
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Illustration Column */}
          <motion.div
            className="lg:col-span-5 relative flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Visual background elements */}
            <div className="absolute w-72 h-72 bg-blue-400/15 rounded-full blur-2xl animate-pulse pointer-events-none" />
            
            {/* Core CSS illustration of a medical lab setup */}
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
              <svg className="w-full h-full drop-shadow-[0_15px_30px_rgba(15,108,189,0.06)]" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Safe grid backplate */}
                <rect x="50" y="50" width="300" height="300" rx="36" fill="#FFFFFF" />
                <rect x="50" y="50" width="300" height="300" rx="36" stroke="#E2E8F0" strokeWidth="1" />
                
                {/* Medical Cross Grid Overlay */}
                <path d="M120 120H280" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M120 200H280" stroke="#F1F5F9" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M120 280H280" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M200 120V280" stroke="#F1F5F9" strokeWidth="2" strokeDasharray="4 4" />

                {/* Rotating DNA strand representation */}
                <g className="animate-pulse">
                  <circle cx="160" cy="140" r="4" fill="#0F6CBD" />
                  <circle cx="180" cy="150" r="5" fill="#3B82F6" />
                  <circle cx="200" cy="160" r="6" fill="#60A5FA" />
                  <circle cx="220" cy="170" r="5" fill="#93C5FD" />
                  <circle cx="240" cy="180" r="4" fill="#BFDBFE" />
                  <line x1="160" y1="140" x2="240" y2="180" stroke="#93C5FD" strokeWidth="1.5" strokeOpacity="0.4" />
                </g>

                {/* Chemical / Medical Flask Structure */}
                <path d="M175 220V190H225V220L250 270C255 280 248 290 238 290H162C152 290 145 280 150 270L175 220Z" fill="#EFF6FF" stroke="#0F6CBD" strokeWidth="3" strokeLinejoin="round" />
                {/* Liquid Level */}
                <path d="M156 258C170 254 185 262 200 258C215 254 230 262 244 258V278C244 284 239 288 233 288H167C161 288 156 284 156 278V258Z" fill="#DBEAFE" />
                
                {/* Capsule illustration */}
                <g transform="translate(110, 210) rotate(-15)">
                  {/* Outer shadow capsule */}
                  <rect x="0" y="0" width="30" height="70" rx="15" fill="#FFFFFF" />
                  <rect x="0" y="0" width="30" height="35" rx="15" fill="#0F6CBD" />
                  <rect x="0" y="35" width="30" height="35" rx="15" fill="#F1F5F9" />
                  <rect x="0" y="0" width="30" height="70" rx="15" stroke="#3B82F6" strokeWidth="2.5" />
                  <line x1="0" y1="35" x2="30" y2="35" stroke="#3B82F6" strokeWidth="2" />
                </g>

                {/* Stethoscope Accent Loop */}
                <path d="M220 280C220 310 280 310 280 270C280 230 230 180 200 180" stroke="#0F6CBD" strokeWidth="3" strokeDasharray="3 3" strokeLinecap="round" />
                
                {/* Small Pill Accents */}
                <circle cx="280" cy="220" r="10" fill="#34D399" />
                <circle cx="280" cy="220" r="10" stroke="#059669" strokeWidth="2" />
                <line x1="273" y1="220" x2="287" y2="220" stroke="#059669" strokeWidth="2" />

                <circle cx="295" cy="240" r="7" fill="#FEE2E2" />
                <circle cx="295" cy="240" r="7" stroke="#EF4444" strokeWidth="1.5" />
                <line x1="290" y1="240" x2="300" y2="240" stroke="#EF4444" strokeWidth="1.5" />
                
                {/* Floating cross indicators */}
                <g className="animate-bounce" style={{ animationDuration: '3s' }}>
                  <path d="M310 110H324M317 103V117" stroke="#0F6CBD" strokeWidth="2" strokeLinecap="round" />
                </g>
                <g className="animate-bounce" style={{ animationDuration: '4s' }}>
                  <path d="M80 280H90M85 275V285" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
                </g>
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Corporate Trust Metrics Grid Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white/65 backdrop-blur-md p-8 rounded-3xl border border-slate-200/55 shadow-md shadow-slate-100/40"
        >
          {stats.map((stat, i) => {
            const IconComponent = stat.icon;
            return (
              <div key={i} className="flex flex-col items-center sm:items-start text-center sm:text-left gap-2 group p-4 rounded-2xl hover:bg-slate-50/50 transition-colors duration-300">
                <div className="p-2.5 bg-blue-50 text-primary rounded-xl group-hover:bg-primary group-hover:text-white transition-all duration-300 shrink-0">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-slate-900 font-display tracking-tight mt-1">{stat.value}</p>
                  <p className="text-xs text-slate-500 font-bold tracking-wide uppercase mt-0.5">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
