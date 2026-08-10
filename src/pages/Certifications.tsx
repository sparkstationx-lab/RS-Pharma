import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  FileText, 
  Download, 
  ExternalLink, 
  Building2, 
  Search, 
  Sparkles, 
  ShieldAlert,
  Check,
  X,
  FileBadge,
  BadgeCheck,
  Eye,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";

interface Certification {
  id: string;
  title: string;
  code: string;
  issuer: string;
  issueDate: string;
  validUntil: string;
  category: "Drug Wholesale License" | "Tax & GST" | "Government & MSME" | "Food & Safety FSSAI" | "Import-Export";
  status: "Active & Verified" | "Renewed";
  description: string;
  standards: string[];
  scope: string;
  images: string[];
}

const certificationsList: Certification[] = [
  {
    id: "cert-20b",
    title: "Form 20-B Wholesale Drug License",
    code: "20B/2039/56/2021",
    issuer: "Licensing Authority, Gwalior (Madhya Pradesh)",
    issueDate: "25-08-2021",
    validUntil: "24-08-2026",
    category: "Drug Wholesale License",
    status: "Active & Verified",
    description: "Licence to sell, stock or exhibit or offer for sale, or distribute by wholesale, drugs other than those specified in Schedules C, C(1) and X under the Drugs and Cosmetics Act, 1940.",
    standards: [
      "Wholesale distribution under supervision of competent person (Radhey Shyam Jadon)",
      "Strict compliance with storage and stock register regulations",
      "Authorized premises: Shop No/Plot No: Vinay Nagar Sector 2 A, Near Urwaigate Ahukhana Kalan, Lashkar, Gwalior",
      "Periodic inspection by Madhya Pradesh Food and Drugs Administration"
    ],
    scope: "Wholesale distribution of general pharmaceutical formulations and medical stock.",
    images: ["/RS PHARMA (DL 20B)_page-0001.jpg"]
  },
  {
    id: "cert-21b",
    title: "Form 21-B Wholesale Drug License (Schedules C & C1)",
    code: "21B/2040/56/2021",
    issuer: "Licensing Authority, Gwalior (Madhya Pradesh)",
    issueDate: "25-08-2021",
    validUntil: "24-08-2026",
    category: "Drug Wholesale License",
    status: "Active & Verified",
    description: "Retail/wholesale sale of drugs specified in Schedule C and C(1) [excluding those specified in Schedule X] to the Drugs and Cosmetics Rules, 1945.",
    standards: [
      "Authorized handling of critical care injectables, biologicals, and antibiotic formulations",
      "Maintained under qualified pharmacist and proprietor supervision",
      "Strict cold-chain and temperature-controlled storage compliance",
      "Approved premises at Vinay Nagar Sector 2A, Gwalior"
    ],
    scope: "Wholesale and institutional distribution of Schedule C & C1 pharmaceutical products.",
    images: ["/RS PHARMA (DL 21B)_page-0001.jpg"]
  },
  {
    id: "cert-gst",
    title: "Government of India GST Registration Certificate",
    code: "23BGCPS1336Q1Z4",
    issuer: "Goods and Services Tax Department (Govt. of India)",
    issueDate: "04/09/2021",
    validUntil: "Not Applicable (Active Regular)",
    category: "Tax & GST",
    status: "Active & Verified",
    description: "Official GST registration certificate under Form GST REG-06 for proprietorship business R S Pharma, registered under Legal Name Radhey Shyam Jadon.",
    standards: [
      "Principal Place of Business: SEC-2, Urwai Gate, Omirai Hostal Ke Piche, Koteswar Road, Gwalior, MP - 474010",
      "Regular taxpayer status with seamless input tax credit compliance",
      "Authorized for interstate and intrastate wholesale pharmaceutical commerce",
      "Approved by Centre / Superintendent Gwalior-1"
    ],
    scope: "Tax compliance and legal billing for all wholesale pharmaceutical transactions.",
    images: [
      "/AA2308210562795_RC04092021_page-0001.jpg",
      "/AA2308210562795_RC04092021_page-0002.jpg",
      "/AA2308210562795_RC04092021_page-0003.jpg"
    ]
  },
  {
    id: "cert-udyam",
    title: "Udyam Registration Certificate (Ministry of MSME)",
    code: "UDYAM-MP-20-0038445",
    issuer: "Ministry of Micro, Small and Medium Enterprises, Govt. of India",
    issueDate: "17/05/2023",
    validUntil: "Permanent (Micro Enterprise)",
    category: "Government & MSME",
    status: "Active & Verified",
    description: "Official MSME recognition certifying R S Pharma as a Micro Enterprise under Major Activity: Services (Pet care services, medical and wholesale support services).",
    standards: [
      "Registered Enterprise: R S Pharma (Proprietorship)",
      "Commencement of Business: 15/05/2023",
      "Official Location: Vinay Nagar Sector 2A, Near Urwai Gate, Ahukhana, Gwalior, MP - 474012",
      "Eligible for government MSME scheme benefits and priority sector support"
    ],
    scope: "Official MSME certification for healthcare supply chain and enterprise services.",
    images: ["/Print _ Udyam Registration Certificate(1)_page-0001.jpg"]
  },
  {
    id: "cert-fssai",
    title: "FSSAI Registration Certificate (Food & Nutritional Uses)",
    code: "21423570003299",
    issuer: "Food Safety and Standards Authority of India (Govt. of MP)",
    issueDate: "11-12-2023",
    validUntil: "10-12-2028",
    category: "Food & Safety FSSAI",
    status: "Active & Verified",
    description: "Registration under FSS Act, 2006 for food business operator (Wholesaler) dealing in foodstuffs intended for particular nutritional uses and standardised food products.",
    standards: [
      "Authorized KOB: Wholesaler of nutritional and dietary supplements",
      "Premises Address: Sec-2 Urwai Gate Omirai Hostal Ke Piche Koteswar Road, Gwalior, MP",
      "Strict compliance with hygiene and nutritional safety standards",
      "Valid 5-year registration term up to December 2028"
    ],
    scope: "Wholesale distribution of medical nutrition, dietary supplements, and health formulations.",
    images: [
      "/b06a0905-835d-47d4-8a6c-29d7f3f2ee52_page-0001.jpg",
      "/b06a0905-835d-47d4-8a6c-29d7f3f2ee52_page-0002.jpg",
      "/b06a0905-835d-47d4-8a6c-29d7f3f2ee52_page-0003.jpg",
      "/b06a0905-835d-47d4-8a6c-29d7f3f2ee52_page-0004.jpg"
    ]
  },
  {
    id: "cert-shop",
    title: "Madhya Pradesh Shop & Establishment Registration",
    code: "GWAL220227SE015192",
    issuer: "District Labour Office, Gwalior (Govt. of Madhya Pradesh)",
    issueDate: "06/02/2024",
    validUntil: "Life Time Validity",
    category: "Government & MSME",
    status: "Active & Verified",
    description: "Establishment registration certificate under Madhya Pradesh Shops and Establishment Act, 1958 for commercial shop operations at Omirai Hostal Ke Piche, Gwalior.",
    standards: [
      "Proprietor & Manager: Radhey Shyam Jadon",
      "Commencement of Business: 01/02/2022",
      "Life time validity under state labour regulations",
      "Full compliance with labor welfare and establishment protocols"
    ],
    scope: "Statutory labor and commercial establishment compliance for R S Pharma.",
    images: ["/REGISTRATION__page-0001.jpg"]
  }
];

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModalCert, setActiveModalCert] = useState<Certification | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  const categories = ["All", "Drug Wholesale License", "Tax & GST", "Government & MSME", "Food & Safety FSSAI", "Import-Export"];

  const filteredCerts = certificationsList.filter(cert => {
    const matchesCategory = selectedCategory === "All" || cert.category === selectedCategory;
    const matchesSearch = cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cert.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenModal = (cert: Certification) => {
    setActiveModalCert(cert);
    setActiveImageIndex(0);
    setIsZoomed(false);
  };

  return (
    <motion.div
      id="certifications-page"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-16 pb-24"
    >
      {/* 1. HERO SECTION */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-gradient-to-tr from-slate-950 via-harmony-dark to-harmony-teal text-white">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0 bg-radial-gradient from-harmony-turquoise/30 via-transparent to-transparent pointer-events-none" 
        />
        <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 backdrop-blur-xs text-harmony-cream rounded-full text-xs font-bold uppercase tracking-wider border border-white/10 mx-auto shadow-sm"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-harmony-turquoise" />
            <span>Official Uploaded Government Certificates</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-display text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-harmony-cream"
          >
            R S Pharma Certifications & Legal Dossier
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-harmony-cream/80 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            Inspect high-resolution official scans of wholesale drug licenses (Forms 20-B & 21-B), GST registration, FSSAI certificate, Udyam MSME, and Shop & Establishment registration under Radhey Shyam Jadon.
          </motion.p>
        </div>
      </section>

      {/* 2. STATS & OVERVIEW BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-harmony-card border border-harmony-teal/20 rounded-3xl p-6 shadow-xl shadow-harmony-dark/5">
          <div className="text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-harmony-dark font-display">100%</span>
            <p className="text-xs font-bold text-harmony-dark/60 uppercase tracking-wider">Statutory Compliant</p>
          </div>
          <div className="text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-primary font-display">2021-2026</span>
            <p className="text-xs font-bold text-harmony-dark/60 uppercase tracking-wider">Wholesale Drug Licenced</p>
          </div>
          <div className="text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-harmony-dark font-display">Gwalior</span>
            <p className="text-xs font-bold text-harmony-dark/60 uppercase tracking-wider">Headquarters & Vault</p>
          </div>
          <div className="text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-emerald-600 font-display">Active</span>
            <p className="text-xs font-bold text-harmony-dark/60 uppercase tracking-wider">GST & FSSAI Verified</p>
          </div>
        </div>
      </div>

      {/* 3. SEARCH AND FILTER CONTROLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary text-white shadow-sm"
                    : "bg-harmony-card text-harmony-dark hover:bg-harmony-teal/10 border border-harmony-teal/15"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-harmony-dark/40" />
            <input
              type="text"
              placeholder="Search certificates by title, number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-harmony-card border border-harmony-teal/20 rounded-xl text-xs text-harmony-dark focus:outline-none focus:border-primary transition-colors shadow-2xs"
            />
          </div>
        </div>

        {/* 4. CERTIFICATIONS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-harmony-card border border-harmony-teal/20 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Thumbnail Header Preview */}
              <div 
                className="relative h-48 bg-slate-900 overflow-hidden cursor-pointer"
                onClick={() => handleOpenModal(cert)}
              >
                <img 
                  src={cert.images[0]} 
                  alt={cert.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Verified
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="text-[10px] font-mono font-bold bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded border border-white/10">
                    {cert.code}
                  </span>
                  <span className="text-[10px] bg-primary/80 backdrop-blur-xs px-2 py-0.5 rounded font-bold flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {cert.images.length} {cert.images.length > 1 ? 'Pages' : 'Page'} Scan
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-0.5 rounded-md inline-block">
                    {cert.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-harmony-dark font-display leading-snug group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-harmony-dark/60 font-medium">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-harmony-dark/80 line-clamp-2 leading-relaxed pt-1">
                    {cert.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-harmony-teal/10">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-harmony-dark/50 font-semibold">Issue Date:</span>
                    <span className="font-bold text-harmony-dark">{cert.issueDate}</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-harmony-dark/50 font-semibold">Validity:</span>
                    <span className="font-bold text-emerald-700">{cert.validUntil}</span>
                  </div>

                  <button
                    onClick={() => handleOpenModal(cert)}
                    className="w-full py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs mt-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View Official Certificate Scans</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCerts.length === 0 && (
          <div className="text-center py-16 bg-harmony-card border border-harmony-teal/15 rounded-3xl space-y-4">
            <ShieldAlert className="w-12 h-12 text-primary mx-auto" />
            <div className="space-y-1">
              <h4 className="text-base font-bold text-harmony-dark">No certificates found</h4>
              <p className="text-xs text-harmony-dark/60">Try adjusting your search query or category filter.</p>
            </div>
            <button
              onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
              className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 5. PROPRIETOR & ESTABLISHMENT DETAILS BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-harmony-dark via-slate-900 to-harmony-dark text-white rounded-3xl p-8 sm:p-12 border border-harmony-teal/30 relative overflow-hidden shadow-2xl space-y-8">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="px-3 py-1 bg-white/10 text-harmony-cream rounded-full text-xs font-bold uppercase tracking-wider border border-white/10 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-harmony-turquoise" />
              <span>Registered Business Entity</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-white leading-tight">
              M/S R S Pharma • Proprietorship under Radhey Shyam Jadon
            </h2>
            <p className="text-xs sm:text-sm text-harmony-cream/80 leading-relaxed font-normal">
              Headquartered at SEC-2, Urwai Gate, Omirai Hostal Ke Piche, Koteswar Road, Gwalior, Madhya Pradesh - 474010. Fully licensed for wholesale pharmaceutical distribution, GST compliance, and import-export operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
              <div className="w-8 h-8 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">GST</div>
              <h4 className="text-sm font-extrabold text-white">GSTIN: 23BGCPS1336Q1Z4</h4>
              <p className="text-xs text-harmony-cream/70 leading-relaxed">
                Registered under Central GST for regular wholesale trade and hospital supply.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
              <div className="w-8 h-8 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">DL</div>
              <h4 className="text-sm font-extrabold text-white">Drug Lic: 20B & 21B</h4>
              <p className="text-xs text-harmony-cream/70 leading-relaxed">
                Official state drug control licenses for wholesale distribution of general and schedule C/C1 drugs.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-2">
              <div className="w-8 h-8 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-bold">FSSAI</div>
              <h4 className="text-sm font-extrabold text-white">Lic: 21423570003299</h4>
              <p className="text-xs text-harmony-cream/70 leading-relaxed">
                Food Safety and Standards Authority of India registration for nutritional foodstuffs.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 relative z-10">
            <div className="flex items-center gap-3">
              <Building2 className="w-6 h-6 text-harmony-turquoise" />
              <div>
                <span className="text-xs font-bold text-white block">Need Verification or License Copies for Hospital Procurement?</span>
                <span className="text-[11px] text-harmony-cream/60">Contact our Gwalior headquarters or download verification dossier instantly.</span>
              </div>
            </div>

            <Link
              to="/contact"
              className="px-6 py-3.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold shadow-lg transition-all text-center shrink-0 cursor-pointer"
            >
              Contact Procurement Desk
            </Link>
          </div>
        </div>
      </section>

      {/* OFFICIAL CERTIFICATE SCAN VIEWER MODAL */}
      <AnimatePresence>
        {activeModalCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-harmony-card border border-harmony-teal/20 rounded-3xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl relative overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-harmony-teal/15 flex items-center justify-between bg-harmony-bg shrink-0">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-primary/15 text-primary rounded-xl">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider">
                      {activeModalCert.code}
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-harmony-dark font-display leading-tight">
                      {activeModalCert.title}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setActiveModalCert(null)}
                  className="p-2.5 rounded-full bg-harmony-card text-harmony-dark/70 hover:text-harmony-dark border border-harmony-teal/20 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body with Image Viewer and Details */}
              <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
                {/* Left: Image Scans Viewer (7 cols) */}
                <div className="lg:col-span-7 space-y-4 flex flex-col">
                  <div className="flex items-center justify-between text-xs font-bold text-harmony-dark">
                    <span>Official Document Scan ({activeImageIndex + 1} of {activeModalCert.images.length})</span>
                    <span className="text-primary font-mono">Click image to toggle zoom</span>
                  </div>

                  <div className="relative bg-slate-950 rounded-2xl overflow-hidden flex-1 min-h-[380px] sm:min-h-[460px] flex items-center justify-center border border-harmony-teal/20 shadow-inner group">
                    <img
                      src={activeModalCert.images[activeImageIndex]}
                      alt={`${activeModalCert.title} page ${activeImageIndex + 1}`}
                      className={`max-h-[500px] w-auto object-contain transition-transform duration-300 cursor-zoom-in ${
                        isZoomed ? "scale-150 cursor-zoom-out" : "scale-100"
                      }`}
                      onClick={() => setIsZoomed(!isZoomed)}
                      referrerPolicy="no-referrer"
                    />

                    {/* Pagination Controls if multiple pages */}
                    {activeModalCert.images.length > 1 && (
                      <>
                        <button
                          onClick={() => {
                            setActiveImageIndex(prev => (prev === 0 ? activeModalCert.images.length - 1 : prev - 1));
                            setIsZoomed(false);
                          }}
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-black/60 text-white rounded-full hover:bg-black transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => {
                            setActiveImageIndex(prev => (prev === activeModalCert.images.length - 1 ? 0 : prev + 1));
                            setIsZoomed(false);
                          }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-black/60 text-white rounded-full hover:bg-black transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Thumbnail Row if multiple pages */}
                  {activeModalCert.images.length > 1 && (
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                      {activeModalCert.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setActiveImageIndex(idx);
                            setIsZoomed(false);
                          }}
                          className={`w-16 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                            activeImageIndex === idx ? "border-primary shadow-md scale-105" : "border-harmony-teal/20 opacity-70 hover:opacity-100"
                          }`}
                        >
                          <img src={img} alt={`Page ${idx + 1}`} className="w-full h-full object-cover object-top" referrerPolicy="no-referrer" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Details & Standards (5 cols) */}
                <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3 p-3.5 bg-harmony-bg rounded-2xl border border-harmony-teal/15 text-xs">
                      <div>
                        <span className="text-harmony-dark/50 block font-semibold">Issue Date</span>
                        <span className="font-bold text-harmony-dark">{activeModalCert.issueDate}</span>
                      </div>
                      <div>
                        <span className="text-harmony-dark/50 block font-semibold">Validity</span>
                        <span className="font-bold text-emerald-700">{activeModalCert.validUntil}</span>
                      </div>
                      <div className="col-span-2 pt-1 border-t border-harmony-teal/10">
                        <span className="text-harmony-dark/50 block font-semibold">Issuer</span>
                        <span className="font-bold text-harmony-dark">{activeModalCert.issuer}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold text-harmony-dark uppercase tracking-wider font-display">
                        Description & Overview
                      </h4>
                      <p className="text-xs text-harmony-dark/80 leading-relaxed">
                        {activeModalCert.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-harmony-dark uppercase tracking-wider font-display">
                        Compliance Standards & Terms
                      </h4>
                      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                        {activeModalCert.standards.map((std, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-harmony-dark">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{std}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-harmony-teal/15 shrink-0">
                    <button
                      onClick={() => setActiveModalCert(null)}
                      className="px-5 py-2.5 bg-harmony-bg text-harmony-dark rounded-xl text-xs font-bold hover:bg-harmony-teal/10 transition-colors cursor-pointer"
                    >
                      Close Viewer
                    </button>
                    <Link
                      to="/contact"
                      className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Request Copy</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

