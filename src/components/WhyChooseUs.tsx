import React from "react";
import { motion } from "motion/react";
import { Award, Truck, Users, HeartHandshake, Tag, Clock, Pill } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Quality Medicines",
    description: "Every therapeutic batch is sourced from audited, WHO-GMP certified manufacturers under strict quality validation standards.",
    color: "from-harmony-dark to-harmony-teal"
  },
  {
    icon: Truck,
    title: "Reliable Distribution",
    description: "Cold-chain monitoring and advanced logistics pipelines ensure that delicate healthcare products maintain compliance in transit.",
    color: "from-harmony-teal to-harmony-mint"
  },
  {
    icon: Users,
    title: "Experienced Team",
    description: "Our board comprises seasoned pharmacists and distribution experts operating under GDP (Good Distribution Practice) guidelines.",
    color: "from-harmony-mint to-harmony-turquoise"
  },
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction",
    description: "Dedicated account executives provide 24/7 client care, rapid dispatch updates, and seamless regulatory paperwork support.",
    color: "from-harmony-turquoise to-harmony-cream"
  },
  {
    icon: Tag,
    title: "Competitive Pricing",
    description: "Direct partnerships with international pharmaceutical producers enable cost efficiencies we pass directly to our medical clients.",
    color: "from-harmony-dark to-harmony-turquoise"
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Optimized express freight models guarantee priority dispatch to prevent critical inventory outages in hospitals and pharmacies.",
    color: "from-harmony-teal to-harmony-cream"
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
    <section id="why-choose-us-section" className="floating-section-card p-6 sm:p-10 md:p-14 lg:p-16">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-harmony-cream border border-harmony-teal/25 text-primary rounded-full text-xs font-bold tracking-wider uppercase shadow-3xs">
            <Pill className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span>Why Partners Trust Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-harmony-dark tracking-tight font-display">
            The Gold Standard in Pharmaceutical Supply
          </h2>
          <p className="text-harmony-dark/80 font-normal">
            At RS Pharma, we don&apos;t just distribute medicines; we protect patient safety by managing a resilient, certified, and cost-effective medical supply chain.
          </p>
        </div>

        {/* 6 Grid Cards in a gorgeous Bento Grid layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-[minmax(240px,_auto)]"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            
            // Define Bento Grid span classes for each index
            let gridSpanClass = "";
            let innerLayoutClass = "";
            
            if (index === 0) {
              // Quality Medicines - Featured Wide Card
              gridSpanClass = "lg:col-span-2 md:col-span-2 col-span-1";
              innerLayoutClass = "flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8";
            } else if (index === 1) {
              // Reliable Distribution - Featured Tall Card
              gridSpanClass = "lg:col-span-1 md:col-span-1 lg:row-span-2 col-span-1 flex flex-col justify-between";
              innerLayoutClass = "flex flex-col justify-between h-full";
            } else if (index === 5) {
              // Timely Delivery - Wide Card at bottom
              gridSpanClass = "lg:col-span-2 md:col-span-1 col-span-1";
              innerLayoutClass = "flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8";
            } else {
              // Standard Cards
              gridSpanClass = "lg:col-span-1 md:col-span-1 col-span-1";
              innerLayoutClass = "flex flex-col justify-start";
            }

            return (
              <motion.div
                key={reason.title}
                id={`why-card-${reason.title.toLowerCase().replace(/\s+/g, "-")}`}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  boxShadow: "0 30px 50px -15px rgba(5, 102, 141, 0.15), 0 12px 24px -10px rgba(5, 102, 141, 0.08)",
                }}
                className={`${gridSpanClass} bg-harmony-card p-6 sm:p-8 md:p-10 rounded-3xl border border-harmony-teal/15 shadow-sm hover:border-primary/40 transition-all duration-300 relative overflow-hidden group flex flex-col`}
              >
                {/* Active hover top bar gradient accent */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${reason.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
                
                <div className={`${innerLayoutClass} w-full`}>
                  {/* Icon Block */}
                  <div className="shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-harmony-bg flex items-center justify-center border border-harmony-teal/10 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/25">
                      <Icon className="w-6 h-6 text-harmony-dark/80 group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>

                  {/* Content block */}
                  <div className="flex-1 space-y-3 mt-4 sm:mt-0">
                    <h3 className="text-xl font-bold text-harmony-dark font-display group-hover:text-primary transition-colors duration-300 flex items-center gap-2">
                      {reason.title}
                      {(index === 0 || index === 1) && (
                        <span className="inline-block text-[10px] bg-harmony-cream text-primary px-2.5 py-0.5 rounded-full font-sans font-bold uppercase tracking-wider border border-harmony-teal/10">
                          Featured
                        </span>
                      )}
                    </h3>
                    
                    <p className="text-harmony-dark/80 text-sm leading-relaxed font-normal">
                      {reason.description}
                    </p>
                  </div>
                </div>

                {/* Subtle decorative background blob for featured cards */}
                {(index === 0 || index === 1 || index === 5) && (
                  <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-colors duration-300 pointer-events-none" />
                )}
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
