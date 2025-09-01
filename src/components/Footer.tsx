import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Linkedin, Mail, Apple, ArrowRight } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "iPhone 16", href: "#showcase" },
    { name: "Camera System", href: "#camera" },
    { name: "Performance", href: "#performance" },
    { name: "Display Technology", href: "#display" },
    { name: "Technical Specs", href: "#specs" }
  ];

  const supportLinks = [
    { name: "AppleCare+", href: "#" },
    { name: "User Guide", href: "#" },
    { name: "Support Communities", href: "#" },
    { name: "Service & Repair", href: "#" },
    { name: "Contact Support", href: "#" }
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Use", href: "#" },
    { name: "Sales & Refunds", href: "#" },
    { name: "Legal", href: "#" },
    { name: "Site Map", href: "#" }
  ];

  return (
    <footer className="relative bg-gradient-to-t from-black via-gray-950 to-gray-900 border-t border-white/10 text-gray-400">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-48 h-48 md:w-64 md:h-64 bg-blue-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-32 h-32 md:w-48 md:h-48 bg-purple-500/3 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative z-10 max-w-7xl">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12 md:mb-16">
          {/* Brand / newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <Apple size={28} className="text-white" />
              <h2 className="text-white text-xl sm:text-2xl font-light tracking-tight">iPhone 16</h2>
            </div>
            
            <p className="text-gray-400 font-light leading-relaxed max-w-full sm:max-w-md text-sm sm:text-base">
              The most advanced iPhone ever created. Forged in titanium and powered by the A17 Pro chip, 
              it's engineered for professionals who demand the extraordinary.
            </p>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                <span>Available now</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>Free delivery & returns</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>AppleCare+ available</span>
              </div>
            </div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="pt-4 sm:pt-6 border-t border-white/10"
            >
              <h3 className="text-white font-medium mb-2 sm:mb-4 text-sm sm:text-base">Stay Updated</h3>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white placeholder-gray-500 focus:border-blue-400 focus:outline-none transition-colors text-sm sm:text-base"
                />
                <button className="bg-white text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center gap-1 sm:gap-2 text-sm sm:text-base">
                  <span>Subscribe</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <h3 className="text-white font-medium text-sm sm:text-base uppercase tracking-wide">
              Explore iPhone
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-1 sm:gap-2 group"
                  >
                    <span>{link.name}</span>
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <h3 className="text-white font-medium text-sm sm:text-base uppercase tracking-wide">
              Support
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-1 sm:gap-2"
                  >
                    {link.name} <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"/>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal / Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <h3 className="text-white font-medium text-sm sm:text-base uppercase tracking-wide">
              Legal & Connect
            </h3>
            
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm mb-4 sm:mb-6">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-2 sm:space-y-4">
              <h4 className="text-white font-medium text-sm sm:text-base">Connect With Us</h4>
              <div className="flex gap-2 sm:gap-4">
                <a href="mailto:support@apple.com" className="p-2 sm:p-3 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 group">
                  <Mail size={18} className="text-gray-400 group-hover:text-white transition-colors"/>
                </a>
                <a href="https://linkedin.com/company/apple" target="_blank" rel="noopener noreferrer" className="p-2 sm:p-3 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 group">
                  <Linkedin size={18} className="text-gray-400 group-hover:text-white transition-colors"/>
                </a>
                <a href="https://apple.com" target="_blank" rel="noopener noreferrer" className="p-2 sm:p-3 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 group">
                  <ExternalLink size={18} className="text-gray-400 group-hover:text-white transition-colors"/>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-6 sm:mb-8"></div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 text-xs sm:text-sm"
        >
          <div className="space-y-1 sm:space-y-2">
            <p className="text-gray-500 font-light">Copyright © {currentYear} Apple Inc. All rights reserved.</p>
            <p className="text-gray-600 text-[10px] sm:text-xs font-light">
              iPhone 15 Pro is a trademark of Apple Inc., registered in the U.S. and other countries.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
              <span className="text-gray-500 text-[10px] sm:text-xs">Choose your country or region:</span>
              <select className="bg-white/5 border border-white/10 rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-white text-[10px] sm:text-xs focus:border-blue-400 focus:outline-none">
                <option value="us">United States</option>
                <option value="ca">Canada</option>
                <option value="uk">United Kingdom</option>
                <option value="de">Germany</option>
                <option value="fr">France</option>
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-gray-500 text-[10px] sm:text-xs">All systems operational</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
