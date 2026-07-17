import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Compass, Eye, ShieldCheck, Milestone, TrendingUp, Sparkles, PhoneCall } from "lucide-react";

const timelineEvents = [
  {
    year: "2018",
    title: "Founding & Licensing",
    description: "RS Pharma was established in Chicago with a certified local wholesale license, partnering with 5 major pharmaceutical companies.",
  },
  {
    year: "2020",
    title: "Cold-Chain Expansion",
    description: "Successfully commissioned a state-of-the-art cold-storage distribution center, adding temperature-sensitive biologics to our portfolio.",
  },
  {
    year: "2022",
    title: "FDA & WHO-GDP Registration",
    description: "Acquired formal Good Distribution Practice (GDP) certification and passed rigorous FDA inspections with perfect compliance ratings.",
  },
  {
    year: "2024",
    title: "National Network Deployment",
    description: "Opened regional logistical hubs in Houston and Atlanta, reducing regional delivery lead times by 40% for emergency clinics.",
  },
  {
    year: "2026",
    title: "Digital Sourcing Integration",
    description: "Rolled out client portal integration, allowing hospital purchasing agents to view verified batch numbers and real-time transit telemetry.",
  },
];

export default function About() {
  return (
    <div id="about-page-container" className="space-y-0">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-radial-gradient from-blue-900/40 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#fcfdfe] to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover Our Story</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 font-display"
          >
            About RS Pharma
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-300 text-lg md:text-xl font-light leading-relaxed"
          >
            A premier pharmaceutical wholesaler committed to providing flawless, safe, and efficient global therapeutic supply networks.
          </motion.p>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section id="company-introduction-section" className="py-20 bg-[#fcfdfe]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Detailed Intro Text */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight font-display">
                Dedicated to Safeguarding Patient Health through Logistic Excellence
              </h2>
              <p className="text-slate-600 leading-relaxed">
                At RS Pharma, we operate with a singular, high-responsibility purpose: to distribute lifesaving pharmaceuticals safely, transparently, and swiftly. We coordinate with healthcare clinics, nursing centers, global clinical trial organizers, and retail pharmacy franchises, providing standard and complex supply chain support.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We understand that every shipment contains critical, patient-essential therapeutics. That is why we mandate strict environmental monitoring inside our cargo vans, utilize state-of-the-art batch separation in our climate-controlled warehouses, and execute comprehensive product origin screening to ensure 100% genuine medical supplies.
              </p>
              
              {/* Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <ShieldCheck className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm font-display">WHO-GDP Complaint</h4>
                    <p className="text-xs text-slate-500 mt-1">Strict quality standards in storage and distribution.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <Milestone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm font-display">FDA Inspected Facilities</h4>
                    <p className="text-xs text-slate-500 mt-1">Licensed and certified clinical-grade depots.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Illustration / Image Placeholders */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white p-2">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
                  alt="RS Pharma research analyst working in safe medical environment"
                  referrerPolicy="no-referrer"
                  className="rounded-xl w-full object-cover aspect-square"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION SECTION */}
      <section id="mission-vision-section" className="py-20 bg-slate-50/50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 md:p-10 rounded-2xl shadow-xs border border-slate-100 relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
              <div className="p-3 bg-blue-50 text-primary rounded-xl inline-block mb-6">
                <Compass className="w-6 h-6 animate-spin-slow" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 font-display">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                To improve community wellness across our regional networks by maintaining a highly responsive, secure, and technologically advanced pharmaceutical wholesale infrastructure. We aim to protect patients and assist healthcare organizations by guaranteeing constant access to critical, genuine, and cost-effective medicines.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 md:p-10 rounded-2xl shadow-xs border border-slate-100 relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500" />
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl inline-block mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 font-display">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                To be recognized as the premier and most trustworthy healthcare distribution partner, driving modern supply-chain integrity, climate-responsible cold storage protocols, and zero-error therapeutic fulfillment across global medical corridors. We build supply networks that doctors and hospitals trust implicitly.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. CHRONOLOGICAL TIMELINE SECTION */}
      <section id="timeline-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase bg-blue-50 text-primary px-3 py-1 rounded-full tracking-wider">
              Corporate History
            </span>
            <h2 className="text-3xl font-bold text-slate-900 font-display">
              Timeline of Sustainable Growth
            </h2>
            <p className="text-slate-500 text-sm">
              From our modest founding to operating advanced regional cold depots, we have consistently scaled operations with a commitment to patient safety.
            </p>
          </div>

          {/* Timeline Layout */}
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline center line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 transform md:-translate-x-1/2" />

            <div className="space-y-12">
              {timelineEvents.map((ev, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={ev.year}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`relative flex flex-col md:flex-row items-start ${
                      isEven ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    {/* Circle Pinpoint */}
                    <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-white transform -translate-x-1/2 mt-1.5 z-10 shadow-xs" />

                    {/* Content Block */}
                    <div className={`pl-10 md:pl-0 w-full md:w-[45%] ${isEven ? "md:text-right md:pr-8" : "md:pl-8"}`}>
                      <span className="inline-block px-3 py-1 bg-blue-50 text-primary text-xs font-bold rounded-lg mb-2">
                        {ev.year}
                      </span>
                      <h4 className="text-lg font-bold text-slate-900 mb-2 font-display">{ev.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{ev.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 5. FUTURE GROWTH & TRUST SECTION */}
      <section id="future-growth-section" className="py-20 bg-slate-50/50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Image */}
            <div className="lg:col-span-5 relative order-last lg:order-first">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80"
                  alt="RS Pharma medicine inventory and capsules"
                  referrerPolicy="no-referrer"
                  className="w-full object-cover aspect-video sm:aspect-4/3"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Column Text */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-primary rounded-full text-xs font-semibold uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Our Strategic Future</span>
              </div>
              
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight font-display">
                Expanding Logistics & Therapeutic Access
              </h2>
              
              <p className="text-slate-600 leading-relaxed">
                As part of our commitment to sustainable distribution growth, RS Pharma is actively expanding its wholesale infrastructure to meet the demands of advanced personalized medicine, gene-therapy cargo, and complex oncology pharmaceuticals.
              </p>
              
              <p className="text-slate-600 leading-relaxed">
                Our strategic plan for the next five years includes acquiring electric-powered cold transport vehicles, integrating zero-loss clean energy at all warehouse hubs, and establishing verified bulk purchasing lanes across European and Asian regulatory centers to combat national medication shortage spikes.
              </p>

              {/* Progress Bullet Points */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                  <p><strong className="text-slate-900">Zero-Loss Temperature Depots:</strong> Advanced backup generators in all hubs.</p>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                  <p><strong className="text-slate-900">Expanding Bio-Similar Pipelines:</strong> Securing trusted distribution rights for new vaccines.</p>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                  <p><strong className="text-slate-900">Integrated Client Portal:</strong> Live order updates and regulatory compliance logs.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="bg-white py-16 text-center border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Ready to Partner with RS Pharma?
          </h3>
          <p className="text-slate-500 max-w-lg mx-auto text-sm">
            Contact our wholesale procurement office to find out how our customized shipping solutions can benefit your clinic.
          </p>
          <div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Contact Us Today</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
