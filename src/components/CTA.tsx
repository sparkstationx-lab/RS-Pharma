import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { MessageSquare, ArrowRight, Phone } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta-banner" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-r from-blue-900 to-slate-900 rounded-3xl p-8 md:p-12 lg:p-16 text-white overflow-hidden shadow-xl"
        >
          {/* Subtle background circles */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-600/10 rounded-full blur-2xl" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-bold tracking-wider uppercase">
              Join Our Global Network
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-display">
              Need a Trusted Pharmaceutical Supplier?
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl font-light leading-relaxed">
              We coordinate supply chains for global clinics, hospitals, and pharmacies. Get in touch with our team today to establish a wholesale account or request bulk product quotations.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                to="/contact"
                className="px-8 py-4 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md cursor-pointer hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Contact Our Sourcing Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <a
                href="tel:+15550192834"
                className="px-6 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm border border-white/10 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" />
                <span>Call Directly: +1 (555) 019-2834</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
