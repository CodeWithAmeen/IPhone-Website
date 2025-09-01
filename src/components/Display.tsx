import React from "react";
import { motion } from "framer-motion";
import { Sun, Monitor, Zap, Eye, ArrowRight } from "lucide-react";

const displayFeatures = [
  {
    icon: <Sun size={24} className="text-amber-400" />,
    title: "2000 nits Peak Brightness",
    desc: "Exceptional visibility in any lighting condition, from dimly lit rooms to bright outdoor environments.",
    metric: "2000",
    unit: "nits"
  },
  {
    icon: <Monitor size={24} className="text-blue-400" />,
    title: "Super Retina XDR",
    desc: "OLED technology delivers true blacks and remarkable color accuracy for professional-grade content.",
    metric: "6.1",
    unit: "inch"
  },
  {
    icon: <Zap size={24} className="text-purple-400" />,
    title: "120Hz ProMotion",
    desc: "Adaptive refresh rate technology provides fluid interactions and improved battery efficiency.",
    metric: "120",
    unit: "Hz"
  },
  {
    icon: <Eye size={24} className="text-emerald-400" />,
    title: "Always-On Display",
    desc: "Essential information remains visible while consuming minimal power through intelligent optimization.",
    metric: "24/7",
    unit: "active"
  },
];

const Display: React.FC = () => {
  return (
    <section
      id="display"
      className="relative bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white py-24 sm:py-32 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-purple-500/4 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.05),transparent_50%)]" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 xl:px-12 relative z-10 max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 mb-8">
            <Monitor size={16} className="text-blue-400" />
            <span className="text-gray-300 text-sm font-medium tracking-wide uppercase">Display Technology</span>
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extralight text-white mb-8 leading-tight tracking-tight">
            Visual
            <span className="block font-thin bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-gray-400 font-light leading-relaxed max-w-3xl mx-auto">
            Experience the pinnacle of display technology. Every pixel, every color, 
            every detail crafted to deliver an unparalleled visual experience.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {displayFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-500 hover:bg-white/8">
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-white/20 transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-light text-white group-hover:text-blue-400 transition-colors duration-300">
                      {feature.metric}
                    </div>
                    <div className="text-xs text-gray-500 font-medium tracking-wide uppercase">
                      {feature.unit}
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-medium text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  {feature.desc}
                </p>
                <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <ArrowRight size={16} className="text-blue-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Showcase image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto"
        >
          <motion.div
            whileHover={{ scale: 1.02, y: -3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative group"
          >
           <img
  src="images/iphone16display.jpg"
  alt="iPhone Professional Display Technology"
  className="w-full max-w-md lg:max-w-sm mx-auto rounded-3xl shadow-2xl border border-white/10 object-contain"
/>


            {/* Gradient overlays */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
          </motion.div>

          {/* Professional specifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto"
          >
            {[
              { label: "Color Gamut", value: "P3 Wide", desc: "Professional color accuracy" },
              { label: "Contrast Ratio", value: "2,000,000:1", desc: "True black levels" },
              { label: "HDR Support", value: "Dolby Vision", desc: "Cinema-grade content" }
            ].map((spec, index) => (
              <div key={index} className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                <div className="text-2xl font-light text-white mb-2">{spec.value}</div>
                <div className="text-sm font-medium text-gray-300 mb-1">{spec.label}</div>
                <div className="text-xs text-gray-500">{spec.desc}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Display;
