import React from "react";
import { motion } from "framer-motion";
import { Cpu, BatteryCharging, Zap, Gamepad2, Award, TrendingUp } from "lucide-react";

const features = [
  {
    icon: <Cpu size={24} className="text-blue-400" />,
    title: "A17 Pro Chip",
    subtitle: "3-nanometer Architecture",
    desc: "Industry-leading 3nm process technology delivers unprecedented performance per watt with revolutionary efficiency.",
    metric: "3nm",
    improvement: "+20% faster",
    color: "blue"
  },
  {
    icon: <Zap size={24} className="text-purple-400" />,
    title: "Neural Engine",
    subtitle: "16-Core AI Processing",
    desc: "Advanced machine learning capabilities power intelligent features and real-time computational photography.",
    metric: "35.17 TOPS",
    improvement: "+2x faster",
    color: "purple"
  },
  {
    icon: <BatteryCharging size={24} className="text-emerald-400" />,
    title: "All-Day Battery Life",
    subtitle: "Intelligent Power Management",
    desc: "Advanced power optimization and fast charging technology keep you connected throughout your entire day.",
    metric: "29 hours",
    improvement: "video playback",
    color: "emerald"
  },
  {
    icon: <Gamepad2 size={24} className="text-pink-400" />,
    title: "Pro-Class GPU",
    subtitle: "Hardware Ray Tracing",
    desc: "Console-quality graphics with real-time ray tracing deliver immersive gaming and professional visualization.",
    metric: "6-Core",
    improvement: "GPU performance",
    color: "pink"
  }
];

const benchmarks = [
  { label: "CPU Performance", value: "2,914,000", unit: "Geekbench 6" },
  { label: "GPU Performance", value: "28,128", unit: "3DMark" },
  { label: "ML Performance", value: "35.17", unit: "TOPS" },
  { label: "Efficiency", value: "20%", unit: "Better" }
];

const Performance: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white py-24 sm:py-32 overflow-hidden">
      {/* Professional background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-purple-500/4 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03),transparent_70%)]" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 xl:px-12 relative z-10 max-w-7xl">
        {/* Professional header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl px-6 py-3 rounded-full border border-white/10 mb-8">
            <Cpu size={18} className="text-blue-400" />
            <span className="text-gray-300 text-sm font-medium tracking-wide uppercase">Performance Technology</span>
            <Award size={16} className="text-amber-400" />
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extralight text-white mb-8 leading-tight tracking-tight">
            Unmatched
            <span className="block font-thin bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Performance
            </span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-gray-400 font-light leading-relaxed max-w-4xl mx-auto">
            The A17 Pro chip represents a quantum leap in mobile computing. 
            Engineered for professionals who demand the ultimate in performance and efficiency.
          </p>
        </motion.div>

        {/* Professional benchmark section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {benchmarks.map((benchmark, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:border-white/20 transition-all duration-300"
            >
              <div className="text-3xl lg:text-4xl font-light text-white mb-2">
                {benchmark.value}
              </div>
              <div className="text-sm font-medium text-gray-300 mb-1">
                {benchmark.label}
              </div>
              <div className="text-xs text-gray-500 font-medium tracking-wide uppercase">
                {benchmark.unit}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-500 hover:bg-white/8 h-full">
                {/* Icon and metric section */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-white/20 transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-light text-white group-hover:text-blue-400 transition-colors duration-300">
                      {feature.metric}
                    </div>
                    <div className="text-xs text-gray-500 font-medium tracking-wide uppercase">
                      {feature.improvement}
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-medium text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm font-light text-blue-400 mb-4">
                  {feature.subtitle}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  {feature.desc}
                </p>
                
                {/* Performance indicator */}
                <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <TrendingUp size={16} className="text-emerald-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Professional performance comparison */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl lg:text-4xl font-light text-white mb-6">
              Industry-Leading Performance
            </h3>
            <p className="text-gray-400 text-lg font-light max-w-3xl mx-auto">
              Benchmarked against the competition, the A17 Pro consistently delivers 
              superior performance across all professional workloads and applications.
            </p>
          </div>

          {/* Performance metrics visualization */}
          <div className="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { 
                title: "CPU Performance", 
                comparison: "Up to 20% faster than A16 Bionic",
                description: "Single and multi-core processing power for professional applications"
              },
              { 
                title: "GPU Performance", 
                comparison: "Up to 20% faster graphics",
                description: "Advanced ray tracing and machine learning acceleration"
              },
              { 
                title: "Power Efficiency", 
                comparison: "Up to 20% more efficient",
                description: "Longer battery life with sustained peak performance"
              }
            ].map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
              >
                <div className="text-2xl font-light text-white mb-4">{metric.title}</div>
                <div className="text-lg text-blue-400 font-medium mb-3">{metric.comparison}</div>
                <div className="text-sm text-gray-400 font-light leading-relaxed">{metric.description}</div>
              </motion.div>
            ))}
          </div>

          {/* Professional certification */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-6 mt-16 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 max-w-2xl mx-auto"
          >
            <Award size={32} className="text-amber-400" />
            <div>
              <div className="text-white font-medium text-lg">Performance Excellence Award</div>
              <div className="text-gray-400 text-sm font-light">Leading Mobile Processor 2024</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Performance;