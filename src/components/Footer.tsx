import React from "react";
import { Link } from "react-router-dom";
import { Activity, MapPin, Phone, Mail, Clock, ShieldCheck, HeartPulse } from "lucide-react";
import logoImg from "@/assets/logoo.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-gradient-to-b from-slate-950 to-slate-900 text-slate-300 border-t border-slate-800 relative overflow-hidden">
      
      {/* Top Value Banner */}
      <div className="bg-slate-950/65 border-b border-slate-800/80 py-8 relative">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4 bg-slate-900/40 p-4 rounded-2xl border border-white/5 shadow-inner">
            <div className="p-2.5 bg-blue-500/10 text-primary rounded-xl shrink-0">
              <ShieldCheck className="w-6 h-6 shrink-0" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-100 font-display">Licensed Wholesale Distributor</p>
              <p className="text-xs text-slate-400 mt-0.5">Compliant with FDA, WHO-GDP, and DSCSA requirements.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-slate-900/40 p-4 rounded-2xl border border-white/5 shadow-inner">
            <div className="p-2.5 bg-blue-500/10 text-primary rounded-xl shrink-0">
              <HeartPulse className="w-6 h-6 shrink-0" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-100 font-display">FDA-Approved Therapeutics</p>
              <p className="text-xs text-slate-400 mt-0.5">Ensuring supply-chain transparency and authentic medicine distribution.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Logo & Intro */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2.5 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-md overflow-hidden border border-white/10">
                <img
                  src={logoImg}
                  alt="RS Pharma Logo"
                  className="w-full h-full object-contain p-1.5"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-primary transition-colors duration-200">
                RS Pharma
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">
              Delivering high-quality medicines and essential medical products with efficiency, absolute integrity, and pharmaceutical excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-display">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-primary transition-colors duration-200 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-primary transition-colors duration-200 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                  <span>About RS Pharma</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-primary transition-colors duration-200 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                  <span>Contact & Inquiries</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-display">
              Contact Details
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  Plot No. 389, Ground Floor,<br />
                  Vinay Nagar Sector 2A,<br />
                  Near Urwai Gate,<br />
                  Ahukhana Kalan, Lashkar,<br />
                  Gwalior, Madhya Pradesh 474012, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+918810660831" className="text-slate-400 hover:text-primary transition-colors">
                  +91 88106 60831
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:sales@rspharmaindia.com" className="text-slate-400 hover:text-primary transition-colors">
                  sales@rspharmaindia.com
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-display">
              Business Hours
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-200 font-bold">Monday &ndash; Friday</p>
                  <p className="text-slate-400 text-xs mt-1">8:00 AM &ndash; 6:00 PM CST</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-500 font-bold">Saturday &ndash; Sunday</p>
                  <p className="text-slate-500 text-xs mt-1">Closed (Emergency Only)</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Block */}
        <div className="mt-16 pt-8 border-t border-slate-800/60 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; {currentYear} RS Pharma. All rights reserved.
          </p>
          <p className="text-slate-500 bg-slate-900 px-3.5 py-1.5 rounded-full border border-white/5">
            Pharmaceutical Distributor License No: <span className="font-mono text-slate-300 font-bold">Wholesale-819-A</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
