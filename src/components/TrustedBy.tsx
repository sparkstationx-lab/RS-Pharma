import React from "react";
import { motion } from "motion/react";
import { Shield, Heart, Plus, Activity, Star, Eye, Layers, Crosshair } from "lucide-react";

const clientPartners = [
  { name: "Apex Hospital Group", icon: Plus, color: "text-rose-500", bg: "bg-rose-50" },
  { name: "LifeLine Medical Stores", icon: Heart, color: "text-emerald-500", bg: "bg-emerald-50" },
  { name: "CureAll Pharma", icon: Activity, color: "text-blue-500", bg: "bg-blue-50" },
  { name: "PrimeCare Network", icon: Shield, color: "text-indigo-500", bg: "bg-indigo-50" },
  { name: "Global Health Trust", icon: Star, color: "text-amber-500", bg: "bg-amber-50" },
  { name: "MedVantage Labs", icon: Eye, color: "text-teal-500", bg: "bg-teal-50" },
  { name: "Metro Pharmacy Inc", icon: Layers, color: "text-cyan-500", bg: "bg-cyan-50" },
  { name: "Zenith Biologics", icon: Crosshair, color: "text-purple-500", bg: "bg-purple-50" }
];

export default function TrustedBy() {
  return (
    <section id="trusted-by-section" className="py-16 bg-slate-50/55 border-y border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-lg md:text-xl font-extrabold text-slate-800 font-display tracking-tight leading-relaxed"
          >
            Trusted by Hospitals, Medical Stores, Healthcare Organizations and Distributors
          </motion.h3>
          <div className="w-16 h-1 bg-primary/20 mx-auto mt-4 rounded-full" />
        </div>

        {/* Grayscale to Color Partner Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {clientPartners.map((partner, index) => {
            const IconComponent = partner.icon;
            return (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-white px-6 py-6.5 rounded-2xl border border-slate-200/50 shadow-xs hover:shadow-md transition-all duration-300 flex items-center gap-3.5 group cursor-pointer"
              >
                {/* Grayscale filter with transition to full-color brand color on hover */}
                <div className="flex items-center gap-3.5 grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 w-full">
                  <div className={`p-2.5 rounded-xl ${partner.bg} ${partner.color} shrink-0 transition-transform duration-500 group-hover:rotate-12`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase font-mono">
                      Partner Client
                    </p>
                    <p className="text-sm font-bold text-slate-800 tracking-tight leading-none mt-1">
                      {partner.name}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
