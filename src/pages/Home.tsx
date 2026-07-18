import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Heart, Sparkles, Scale, RefreshCw, Zap } from "lucide-react";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import CTA from "../components/CTA";
import ValueCard from "../components/ValueCard";
import TrustedBy from "../components/TrustedBy";
import FAQSection from "../components/FAQSection";

const companyValues = [
  {
    icon: Scale,
    title: "Integrity",
    description: "Honesty is the baseline of our operations. We strictly adhere to fair wholesale practices, ethical supply contracts, and comprehensive legal compliance.",
  },
  {
    icon: ShieldCheck,
    title: "Quality",
    description: "We enforce double-verification batch checks. All partner manufacturers must demonstrate active FDA, ISO, or WHO-GMP certifications.",
  },
  {
    icon: Heart,
    title: "Trust",
    description: "Building long-term supply resilience for medical clinics is our priority. We maintain absolute transparency in origin sourcing and pricing structures.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "By integrating automated dispatch logging and temperature-tracking cold chains, we introduce digital security into traditional pharmaceutical supply.",
  },
  {
    icon: RefreshCw,
    title: "Customer First",
    description: "Every hospital ward, clinic, and community pharmacy receives custom-tailored dispatch priority, emergency shipping queues, and dedicated assistance.",
  },
];

export default function Home() {
  return (
    <motion.div
      id="home-page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-0"
    >
      
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 1.5 TRUSTED BY SECTION */}
      <TrustedBy />

      {/* 2. ABOUT PREVIEW SECTION */}
      <section id="about-preview-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Graphic Grid */}
            <div className="lg:col-span-5 relative">
              <div className="absolute top-4 left-4 right-4 bottom-4 border border-primary/20 rounded-2xl transform translate-x-4 translate-y-4 pointer-events-none" />
              <div className="relative rounded-2xl overflow-hidden shadow-xl bg-slate-100 aspect-4/3 group">
                <img
                  src="https://images.unsplash.com/photo-1579165466521-35b3173ec716?auto=format&fit=crop&w=800&q=80"
                  alt="RS Pharma modern sterile laboratory equipment"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <p className="text-xs font-bold text-primary-light uppercase tracking-wider">Quality Operations</p>
                    <p className="text-white font-bold text-lg font-display">GMP Certified Warehousing</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Information Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-primary rounded-full text-xs font-semibold uppercase tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About RS Pharma</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-display">
                Connecting Global Healthcare with High-Performance Supply Chain Solutions
              </h2>
              
              <p className="text-slate-600 leading-relaxed">
                RS Pharma is an established, regulated pharmaceutical wholesale distributor. We serve as a critical bridge between prominent multi-national therapeutic manufacturers and local healthcare institutions. Our operational ethos revolves around safety, quick delivery times, and strict regulatory adherence.
              </p>
              
              <p className="text-slate-600 leading-relaxed">
                By investing heavily in temperature-controlled warehouses, rigorous batch validation procedures, and real-time transit tracing, we guarantee the safety and efficacy of medical supplies from our warehouse dock to your clinical environment.
              </p>

              <div className="pt-2">
                <Link
                  id="about-preview-read-more"
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl text-sm font-semibold shadow-xs hover:shadow-md transition-all duration-200 group/link cursor-pointer"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US SECTION */}
      <WhyChooseUs />

      {/* 4. OUR VALUES SECTION */}
      <section id="our-values-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold bg-blue-50 text-primary px-3 py-1 rounded-full uppercase tracking-wider">
              Corporate Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display">
              Our Core Principles
            </h2>
            <p className="text-slate-600">
              Our daily choices are guided by five fundamental values that protect patients, honor partner contracts, and maintain clinical standard guidelines.
            </p>
          </div>

          {/* Value Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {companyValues.map((val, index) => (
              <ValueCard
                key={val.title}
                icon={val.icon}
                title={val.title}
                description={val.description}
                index={index}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 4.5 FAQ SECTION */}
      <FAQSection />

      {/* 5. CTA SECTION */}
      <CTA />

    </motion.div>
  );
}
