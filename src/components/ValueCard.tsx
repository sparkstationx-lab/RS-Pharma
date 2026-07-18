import React from "react";
import { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

interface ValueCardProps {
  key?: string | number;
  icon: any;
  title: string;
  description: string;
  index: number;
}

export default function ValueCard({ icon: Icon, title, description, index }: ValueCardProps) {
  return (
    <motion.div
      id={`value-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="bg-white p-8 rounded-2xl shadow-xs border border-slate-100 hover:shadow-md transition-shadow duration-300 relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-2 h-full bg-primary transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
      <div className="p-3 bg-harmony-cream/25 text-primary rounded-xl inline-block mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-3 font-display">
        {title}
      </h3>
      <p className="text-slate-600 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
