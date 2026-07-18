import React from "react";
import { motion } from "motion/react";
import { Award, Truck, Users, HeartHandshake, Tag, Clock, Pill } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Quality Medicines",
    description: "Every therapeutic batch is sourced from audited, WHO-GMP certified manufacturers under strict quality validation standards.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Truck,
    title: "Reliable Distribution",
    description: "Cold-chain monitoring and advanced logistics pipelines ensure that delicate healthcare products maintain compliance in transit.",
    color: "from-indigo-500 to-blue-500"
  },
  {
    icon: Users,
    title: "Experienced Team",
    description: "Our board comprises seasoned pharmacists and distribution experts operating under GDP (Good Distribution Practice) guidelines.",
    color: "from-sky-500 to-indigo-500"
  },
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction",
    description: "Dedicated account executives provide 24/7 client care, rapid dispatch updates, and seamless regulatory paperwork support.",
    color: "from-emerald-500 to-teal-500"
  },
  {
    icon: Tag,
    title: "Competitive Pricing",
    description: "Direct partnerships with international pharmaceutical producers enable cost efficiencies we pass directly to our medical clients.",
    color: "from-amber-500 to-orange-500"
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Optimized express freight models guarantee priority dispatch to prevent critical inventory outages in hospitals and pharmacies.",
    color: "from-red-500 to-pink-500"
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
    <section id="why-choose-us-section" className="py-24 bg-gradient-to-b from-slate-50/50 via-white to-slate-50/50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-slate-200/50" />
      
      {/* Decorative Grid Lines in background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-50 border border-blue-100/50 text-primary rounded-full text-xs font-bold tracking-wider uppercase shadow-3xs">
            <Pill className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
            <span>Why Partners Trust Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-display">
            The Gold Standard in Pharmaceutical Supply
          </h2>
          <p className="text-slate-600 font-normal">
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
                  y: -10,
                  boxShadow: "0 25px 40px -15px rgba(15, 108, 189, 0.12), 0 10px 20px -10px rgba(15, 108, 189, 0.05)",
                }}
                className="bg-white p-8 rounded-3xl border border-slate-200/50 shadow-sm transition-all duration-300 relative overflow-hidden group"
              >
                {/* Active hover top bar gradient accent */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${reason.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
                
                {/* Icon block */}
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 border border-slate-100 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300 group-hover:shadow-md group-hover:shadow-primary/20">
                  <Icon className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors duration-300" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-4 font-display group-hover:text-primary transition-colors duration-300">
                  {reason.title}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed font-normal">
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
