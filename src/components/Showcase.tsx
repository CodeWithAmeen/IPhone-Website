import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowRight, Star } from 'lucide-react';

const Showcase: React.FC = () => {
  return (
    <section id="design" className="bg-gradient-to-br from-gray-950 via-gray-900 to-black py-20 lg:py-28 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8 xl:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Refined iPhone presentation */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            {/* Elegant background glow */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.15, 0.25, 0.15]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-radial from-blue-600/20 via-purple-600/15 to-transparent rounded-full blur-3xl transform scale-150"
            />
            
            {/* Main device container */}
            <motion.div
              whileHover={{ 
                scale: 1.02,
                rotateY: 5,
                transition: { duration: 0.6, ease: "easeOut" }
              }}
              className="relative z-10 perspective-1000"
            >
              <div className="w-full max-w-md lg:max-w-lg mx-auto">
                {/* iPhone frame with premium styling */}
                <div className="bg-gradient-to-b from-gray-600 via-gray-700 to-gray-800 rounded-[3rem] p-4 shadow-2xl shadow-black/60">
                  <div className="bg-black rounded-[2.5rem] relative overflow-hidden aspect-[9/19.5] border border-gray-600/30">
                    <img 
                      src="https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                      alt="iPhone 15 Pro Premium Design"
                      className="w-full h-full object-cover rounded-[2.5rem]"
                    />
                    
                    {/* Dynamic Island with subtle animation */}
                    <motion.div
                      animate={{ opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-4 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-full border border-gray-500/40"
                    />
                    
                    {/* Refined content overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.8 }}
                        viewport={{ once: true }}
                        className="text-white text-center"
                      >
                        <div className="text-sm font-light text-gray-300 mb-2 tracking-wide uppercase">
                          Available in
                        </div>
                        <div className="text-lg font-medium tracking-tight">
                          Natural • Blue • White • Black
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Minimalist floating elements */}
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                rotate: { duration: 30, repeat: Infinity, ease: "linear" },
                scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute -top-8 -right-8 w-16 h-16 border border-white/10 rounded-full"
            />
            <motion.div
              animate={{ 
                rotate: -360,
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{ 
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                opacity: { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute -bottom-6 -left-6 w-12 h-12 border border-purple-400/20 rounded-full"
            />
          </motion.div>

          {/* Right side - Professional content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center lg:text-left order-1 lg:order-2 space-y-8"
          >
            {/* Premium badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl px-6 py-3 rounded-full border border-white/10"
            >
              <Star size={16} className="text-amber-400 fill-current" />
              <span className="text-gray-200 font-medium text-sm tracking-wide uppercase">
                Pro Series
              </span>
            </motion.div>
            
            {/* Main headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white leading-[1.1] tracking-tight">
                Beyond
                <span className="block font-thin bg-gradient-to-r from-blue-400 via-white to-purple-400 bg-clip-text text-transparent">
                  Extraordinary
                </span>
              </h2>
              
              <p className="text-xl lg:text-2xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Where innovation meets elegance. The iPhone 15 Pro redefines what's possible 
                in a smartphone, delivering uncompromising performance wrapped in timeless design.
              </p>
            </motion.div>
            
            {/* Professional stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6 lg:gap-8"
            >
              {[
                { value: "48MP", label: "Pro Camera", accent: "text-blue-400" },
                { value: "A17", label: "Pro Chip", accent: "text-purple-400" },
                { value: "29hr", label: "Battery Life", accent: "text-green-400" },
                { value: "5G", label: "Connectivity", accent: "text-orange-400" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.2 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className={`text-3xl lg:text-4xl font-extralight ${stat.accent} mb-2 transition-all duration-300 group-hover:scale-110`}>
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-sm font-medium tracking-wide uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            {/* Call to action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.6 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-white text-black px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:bg-gray-100 flex items-center justify-center gap-3"
              >
                <span>Explore Features</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="border border-white/20 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:border-white/40 hover:bg-white/5"
              >
                Compare Models
              </motion.button>
            </motion.div>

            {/* Professional testimonial/award */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 2 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 pt-8 border-t border-white/10"
            >
              <Award size={24} className="text-amber-400" />
              <div>
                <div className="text-white font-medium">Design Excellence Award</div>
                <div className="text-gray-400 text-sm">Innovation in Mobile Technology 2024</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Refined background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-radial from-blue-500/10 to-transparent rounded-full"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.1, 0.03]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 left-0 w-80 h-80 bg-gradient-radial from-purple-500/8 to-transparent rounded-full"
        />
      </div>
    </section>
  );
};

export default Showcase;