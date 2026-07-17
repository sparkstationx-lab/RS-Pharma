import React from "react";
import { Link } from "react-router-dom";
import { Activity, MapPin, Phone, Mail, Clock, ShieldCheck, HeartPulse } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Top Value Banner */}
      <div className="bg-slate-950/40 border-b border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
            <p className="text-sm font-medium text-slate-200">
              Licensed Pharmaceutical Wholesaler & Distributor
            </p>
          </div>
          <div className="flex items-center gap-3">
            <HeartPulse className="w-6 h-6 text-primary shrink-0" />
            <p className="text-sm font-medium text-slate-200">
              Providing High-Quality FDA-Approved Therapeutics
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Intro */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group cursor-pointer">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white">
                <Activity className="w-4.5 h-4.5" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-primary transition-colors duration-200">
                RS Pharma
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Delivering high-quality medicines and essential medical products with efficiency, absolute integrity, and pharmaceutical excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-display">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-primary transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors duration-200">
                  About RS Pharma
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors duration-200">
                  Contact & Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-display">
              Contact Details
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  782 Medical Center Plaza, Suite 400, Chicago, IL 60611
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+15550192834" className="text-slate-400 hover:text-primary transition-colors">
                  +1 (555) 019-2834
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@rspharma-dist.com" className="text-slate-400 hover:text-primary transition-colors">
                  info@rspharma-dist.com
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-display">
              Business Hours
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-200 font-medium">Monday &ndash; Friday</p>
                  <p className="text-slate-400 text-xs mt-0.5">8:00 AM &ndash; 6:00 PM CST</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-500 font-medium">Saturday &ndash; Sunday</p>
                  <p className="text-slate-500 text-xs mt-0.5">Closed (Emergency Only)</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Block */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; {currentYear} RS Pharma. All rights reserved.
          </p>
          <p className="text-slate-600">
            Pharmaceutical Distributor License No: Wholesale-819-A
          </p>
        </div>
      </div>
    </footer>
  );
}
