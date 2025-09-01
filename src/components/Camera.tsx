import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera as CameraIcon, Video, Zap, Aperture, Focus, Sparkles } from 'lucide-react';

const Camera: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const cameraFeatures = [
    {
      icon: <CameraIcon size={32} />,
      title: "48MP Main Camera",
      description: "Second-generation 48MP Main camera with advanced quad-pixel sensor delivers incredible detail and 2x Telephoto quality at 48mm focal length.",
      image: "https://images.pexels.com/photos/3844796/pexels-photo-3844796.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      specs: ["f/1.78 aperture", "Sensor-shift OIS", "100% Focus Pixels"]
    },
    {
      icon: <Focus size={32} />,
      title: "5x Telephoto Camera",
      description: "New 5x Telephoto camera with the longest optical zoom ever on iPhone. Capture subjects from farther away with incredible detail and clarity.",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      specs: ["120mm focal length", "f/2.8 aperture", "3D sensor-shift OIS"]
    },
    {
      icon: <Sparkles size={32} />,
      title: "Night Mode",
      description: "Revolutionary Night mode works across all cameras, using advanced computational photography to capture stunning images in challenging lighting conditions.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      specs: ["All cameras", "Smart HDR 5", "Photographic Styles"]
    },
    {
      icon: <Video size={32} />,
      title: "ProRes & Log Recording",
      description: "Professional video recording with 4K ProRes and Log formats. Cinematic mode with shallow depth of field and focus transitions.",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      specs: ["4K ProRes", "Academy Color Encoding", "Action mode"]
    }
  ];

  return (
    <section id="camera" className="bg-gray-900 py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gray-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700/50 mb-6"
          >
            <CameraIcon size={16} className="text-purple-400" />
            <span className="text-gray-300 font-poppins text-sm font-medium">Professional Photography</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-poppins font-bold text-white mb-6">
            Pro Camera
            <span className="block bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              System
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 font-poppins max-w-4xl mx-auto leading-relaxed">
            The most advanced camera system ever in an iPhone. Capture stunning photos and videos 
            with professional-level control, computational photography, and breakthrough optical zoom capabilities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Enhanced Camera mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            {/* Background glow */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl"
            />
            
            <div className="relative z-10 max-w-sm sm:max-w-md mx-auto">
              <motion.div
                whileInView={{ 
                  rotateY: [0, 15, 0, -10, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 8, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                viewport={{ once: true }}
                className="w-full"
              >
                <div className="bg-gradient-to-b from-gray-700 to-gray-900 rounded-[3rem] p-6 sm:p-8 shadow-2xl">
                  {/* Enhanced Triple camera system */}
                  <div className="bg-black rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                    {/* Camera module background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl"></div>
                    
                    <div className="relative grid grid-cols-2 gap-4 sm:gap-6">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.15, 1],
                          boxShadow: [
                            "0 0 0 rgba(59, 130, 246, 0)",
                            "0 0 30px rgba(59, 130, 246, 0.3)",
                            "0 0 0 rgba(59, 130, 246, 0)"
                          ]
                        }}
                        transition={{ duration: 4, repeat: Infinity, delay: 0 }}
                        className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center shadow-lg"
                      >
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black rounded-full flex items-center justify-center">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full opacity-90 shadow-inner"></div>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-black"></div>
                      </motion.div>
                      
                      <motion.div
                        animate={{ 
                          scale: [1, 1.15, 1],
                          boxShadow: [
                            "0 0 0 rgba(147, 51, 234, 0)",
                            "0 0 30px rgba(147, 51, 234, 0.3)",
                            "0 0 0 rgba(147, 51, 234, 0)"
                          ]
                        }}
                        transition={{ duration: 4, repeat: Infinity, delay: 1.3 }}
                        className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center shadow-lg"
                      >
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black rounded-full flex items-center justify-center">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-purple-400 rounded-full opacity-90 shadow-inner"></div>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-2 border-black"></div>
                      </motion.div>
                      
                      <motion.div
                        animate={{ 
                          scale: [1, 1.15, 1],
                          boxShadow: [
                            "0 0 0 rgba(34, 197, 94, 0)",
                            "0 0 30px rgba(34, 197, 94, 0.3)",
                            "0 0 0 rgba(34, 197, 94, 0)"
                          ]
                        }}
                        transition={{ duration: 4, repeat: Infinity, delay: 2.6 }}
                        className="col-span-2 mx-auto w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center shadow-lg"
                      >
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black rounded-full flex items-center justify-center">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-400 rounded-full opacity-90 shadow-inner"></div>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-black"></div>
                      </motion.div>
                    </div>
                    
                    {/* Camera module label */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 1 }}
                      viewport={{ once: true }}
                      className="text-center mt-6"
                    >
                      <div className="text-white font-poppins font-semibold text-sm sm:text-base">Pro Camera System</div>
                      <div className="text-gray-400 font-poppins text-xs sm:text-sm">Main • Ultra Wide • Telephoto</div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Enhanced background elements */}
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute -top-12 -right-12 w-32 h-32 border border-purple-500/20 rounded-full opacity-40"
            />
            <motion.div
              animate={{ 
                y: [0, 30, 0],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 -left-16 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl"
            />
          </motion.div>

          {/* Right side - Enhanced Feature selector */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6 order-1 lg:order-2"
          >
            {cameraFeatures.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, x: 5 }}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                  activeFeature === index 
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-2 border-blue-500/50 shadow-lg shadow-blue-500/10' 
                    : 'bg-gray-800/80 backdrop-blur-sm border-2 border-gray-700 hover:border-gray-600'
                }`}
                onClick={() => setActiveFeature(index)}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-xl transition-colors duration-300 ${
                    activeFeature === index 
                      ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg' 
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-poppins font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-400 font-poppins leading-relaxed mb-3">
                      {feature.description}
                    </p>
                    
                    {/* Feature specs */}
                    <div className="flex flex-wrap gap-2">
                      {feature.specs.map((spec, specIndex) => (
                        <span 
                          key={specIndex}
                          className="text-xs font-poppins bg-gray-700/50 text-gray-300 px-2 py-1 rounded-full"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <AnimatePresence mode="wait">
                  {activeFeature === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, scale: 0.95 }}
                      animate={{ opacity: 1, height: 'auto', scale: 1 }}
                      exit={{ opacity: 0, height: 0, scale: 0.95 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="relative mt-4 rounded-xl overflow-hidden">
                        <img 
                          src={feature.image}
                          alt={feature.title}
                          className="w-full h-40 sm:h-48 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                        <div className="absolute bottom-3 left-3 text-white">
                          <div className="text-sm font-poppins font-semibold">Sample Photo</div>
                          <div className="text-xs text-gray-300 font-poppins">Shot on iPhone 15 Pro</div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Enhanced background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-64 h-64 border border-purple-500/5 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-80 h-80 border border-blue-500/5 rounded-full"
        />
      </div>
    </section>
  );
};


export default Camera