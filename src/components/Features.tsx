import React from "react";
import { motion } from "framer-motion";
import { Shield, Camera, Cpu, Battery, Smartphone, Fingerprint, Wifi, Music, Satellite } from "lucide-react";

const IPHONE16_FEATURES = [
  {
    icon: Smartphone,
    iconColor: "text-blue-400",
    title: "AeroTitanium Frame",
    description: "Ultra-lightweight and durable titanium alloy chassis for premium feel and strength.",
  },
  {
    icon: Camera,
    iconColor: "text-pink-400",
    title: "108MP Ultra Camera",
    description: "Next-gen camera system with AI-enhanced photography and 8K video recording.",
  },
  {
    icon: Cpu,
    iconColor: "text-purple-400",
    title: "A18 Quantum Chip",
    description: "Lightning-fast processing with advanced AI optimization for seamless multitasking.",
  },
  {
    icon: Battery,
    iconColor: "text-green-400",
    title: "Week-Long Battery",
    description: "Breakthrough energy-efficient design allowing extended usage without frequent charging.",
  },
  {
    icon: Shield,
    iconColor: "text-yellow-400",
    title: "Dynamic Island 2.0",
    description: "Enhanced interactive hub for notifications, widgets, and real-time updates.",
  },
  {
    icon: Fingerprint,
    iconColor: "text-red-400",
    title: "Ultra-Secure Biometric",
    description: "Next-level security with multi-modal biometric authentication and privacy enhancements.",
  },
  {
    icon: Wifi,
    iconColor: "text-cyan-400",
    title: "Satellite Connectivity",
    description: "Global satellite-based connectivity for emergencies and remote communications.",
  },
  {
    icon: Music,
    iconColor: "text-orange-400",
    title: "Spatial Audio Pro",
    description: "Immersive audio experience with real-time 3D sound and adaptive soundstage.",
  },
  {
    icon: Satellite,
    iconColor: "text-teal-400",
    title: "Smart Navigation",
    description: "AI-driven navigation system for precise location tracking and route optimization.",
  },
];

const ANIMATION_CONFIG = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 },
  viewport: { once: true },
};

const FeatureCard = ({ feature, index }) => {
  const IconComponent = feature.icon;
  
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="group relative bg-gray-900/40 border border-gray-800 rounded-2xl p-8 
                 hover:border-gray-700 hover:bg-gray-900/60 transition-all duration-300 
                 flex flex-col items-center text-center"
    >
      <div className="mb-6 p-3 rounded-xl bg-gray-800/50 group-hover:scale-110 transition-transform duration-300">
        <IconComponent size={32} className={feature.iconColor} />
      </div>
      
      <h3 className="text-xl font-semibold font-poppins mb-3 text-white">
        {feature.title}
      </h3>
      
      <p className="text-gray-400 font-poppins leading-relaxed text-sm">
        {feature.description}
      </p>
    </motion.article>
  );
};

const Features = () => {
  return (
    <section
      id="features"
      className="relative bg-black text-white py-20 sm:py-28 overflow-hidden"
      aria-labelledby="features-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/40 via-black to-purple-900/10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.header
          {...ANIMATION_CONFIG}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h2 
            id="features-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold font-poppins mb-6 
                       bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
          >
            iPhone 16 Features
          </h2>
          
          <p className="text-lg sm:text-xl text-gray-400 font-poppins leading-relaxed max-w-2xl mx-auto">
            Discover the next level of innovation with iPhone 16. Every feature is engineered 
            for unmatched performance, style, and security.
          </p>
        </motion.header>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {IPHONE16_FEATURES.map((feature, index) => (
            <FeatureCard 
              key={`feature-${index}`}
              feature={feature} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
