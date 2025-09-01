import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/30 via-black to-blue-900/20"></div>
      
      {/* Animated background elements */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-20 items-center min-h-[80vh]">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-gray-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700/50 mb-6"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-gray-300 font-poppins text-sm font-medium">Now Available</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-poppins font-bold text-white mb-6 leading-[1.1]"
            >
              The Most
              <span className="block bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Advanced iPhone
              </span>
              <span className="block text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light text-gray-300 mt-2">
                Ever Created
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg sm:text-xl text-gray-400 mb-8 font-poppins max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Forged in aerospace-grade titanium and powered by the groundbreaking A17 Pro chip. 
              Experience unprecedented performance, professional photography capabilities, and 
              intelligent features that adapt to your lifestyle.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-8 text-sm text-gray-400 font-poppins"
            >
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                <span>Titanium Design</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                <span>48MP Pro Camera</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-pink-400 rounded-full"></div>
                <span>A17 Pro Chip</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -3, boxShadow: "0 20px 40px rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="group bg-white text-black px-8 py-4 rounded-full font-poppins font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 flex items-center gap-2 min-w-[160px] justify-center"
              >
                <span>Buy from $999</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -3, borderColor: '#ffffff' }}
                whileTap={{ scale: 0.95 }}
                className="group border-2 border-gray-600 text-white px-8 py-4 rounded-full font-poppins font-semibold text-lg transition-all duration-300 hover:border-white hover:shadow-2xl hover:shadow-white/10 flex items-center gap-2 min-w-[160px] justify-center"
              >
                <Play size={16} className="group-hover:scale-110 transition-transform duration-300" />
                <span>Watch Film</span>
              </motion.button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="mt-12 text-center lg:text-left"
            >
              <p className="text-xs text-gray-500 font-poppins mb-2">Starting at</p>
              <div className="flex items-baseline justify-center lg:justify-start gap-2">
                <span className="text-3xl font-poppins font-bold text-white">$999</span>
                <span className="text-lg text-gray-400 font-poppins">or $41.62/mo. for 24 mo.*</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Enhanced iPhone mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <motion.div
              animate={{ 
                y: [-15, 15, -15],
                rotateY: [0, 5, 0, -5, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                repeatType: "reverse",
                ease: "easeInOut" 
              }}
              className="relative group"
            >
              {/* Glow effect */}
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-[3rem] blur-2xl"
              />
              
              <div className="relative w-72 sm:w-80 lg:w-96 h-[480px] sm:h-[520px] lg:h-[600px] bg-gradient-to-b from-gray-700 to-gray-900 rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-black rounded-[2.5rem] relative overflow-hidden border border-gray-700/50">
                  <img 
                    src="https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop"
                    alt="iPhone 15 Pro Dynamic Island Display"
                    className="w-full h-full object-cover rounded-[2.5rem]"
                  />
                  
                  {/* Dynamic Island */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-4 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-full border border-gray-600/50"
                  />
                  
                  {/* Screen overlay with content */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 1.5 }}
                      className="text-white text-center"
                    >
                      <div className="text-sm font-poppins text-gray-300 mb-1">Super Retina XDR</div>
                      <div className="text-lg font-poppins font-semibold">6.1" Always-On Display</div>
                    </motion.div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                  scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute -top-8 -right-8 w-24 h-24 border border-blue-500/30 rounded-full opacity-40"
              />
              <motion.div
                animate={{ 
                  rotate: -360,
                  scale: [1.1, 1, 1.1]
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute -bottom-8 -left-8 w-20 h-20 border border-purple-500/30 rounded-full opacity-30"
              />
              <motion.div
                animate={{ 
                  y: [-10, 10, -10],
                  opacity: [0.2, 0.5, 0.2]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 -right-12 w-16 h-16 border border-pink-500/20 rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>
        
        {/* Bottom scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-3 bg-gray-400 rounded-full mt-2"
            />
          </motion.div>
          <p className="text-xs text-gray-500 font-poppins mt-2">Scroll to explore</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;