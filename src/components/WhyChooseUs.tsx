import React from "react";
import { motion } from "motion/react";
import { Award, Truck, Users, HeartHandshake, Tag, Clock, Pill } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Quality Medicines",
    description: "Every therapeutic batch is sourced from audited, WHO-GMP certified manufacturers under strict quality validation standards.",
  },
  {
    icon: Truck,
    title: "Reliable Distribution",
    description: "Cold-chain monitoring and advanced logistics pipelines ensure that delicate healthcare products maintain compliance in transit.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description: "Our board comprises seasoned pharmacists and distribution experts operating under GDP (Good Distribution Practice) guidelines.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction",
    description: "Dedicated account executives provide 24/7 client care, rapid dispatch updates, and seamless regulatory paperwork support.",
  },
  {
    icon: Tag,
    title: "Competitive Pricing",
    description: "Direct partnerships with international pharmaceutical producers enable cost efficiencies we pass directly to our medical clients.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Optimized express freight models guarantee priority dispatch to prevent critical inventory outages in hospitals and pharmacies.",
  },
];

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="why-choose-us-section" className="py-20 bg-slate-50/50 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-slate-100" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-primary rounded-full text-xs font-semibold tracking-wider uppercase">
            <Pill className="w-3.5 h-3.5" />
            <span>Why Partners Trust Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-display">
            The Gold Standard in Pharmaceutical Supply
          </h2>
          <p className="text-slate-600">
            At RS Pharma, we don&apos;t just distribute medicines; we protect patient safety by managing a resilient, certified, and cost-effective medical supply chain.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                id={`why-card-${reason.title.toLowerCase().replace(/\s+/g, "-")}`}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 25px -5px rgba(15, 108, 189, 0.05), 0 10px 10px -5px rgba(15, 108, 189, 0.02)",
                }}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xs transition-shadow duration-300 relative overflow-hidden group"
              >
                {/* Active hover top bar accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                
                {/* Icon block */}
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 font-display">
                  {reason.title}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
