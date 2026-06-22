import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Layers, Code, ExternalLink, ArrowDown, Sparkles } from 'lucide-react';
import { processSteps } from '../data';

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const getIcon = (name: string, className: string) => {
    switch (name) {
      case 'Search':
        return <Search className={className} size={22} />;
      case 'Layers':
        return <Layers className={className} size={22} />;
      case 'Code':
        return <Code className={className} size={22} />;
      case 'ExternalLink':
        return <ExternalLink className={className} size={22} />;
      default:
        return <Search className={className} size={22} />;
    }
  };

  return (
    <section id="process" className="py-24 bg-luxury-bg relative overflow-hidden">
      {/* Background Decorative glow */}
      <div className="absolute top-[10%] left-[25%] w-[450px] h-[450px] bg-brand-blue/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-widest text-[#4F8EF7] uppercase mb-3 flex items-center justify-center space-x-1.5"
          >
            <Sparkles size={12} className="text-brand-blue" />
            <span>Structured Path to Conversion</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            How We Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed"
          >
            We've refined our execution workflow to deliver elite, high-converting digital portals rapidly without cutting a single corner.
          </motion.p>
        </div>

        {/* Timeline Desktop Row (Hidden on mobile) */}
        <div id="desktop-timeline" className="hidden lg:block relative mb-16">
          {/* Animated SVG horizontal connecting timeline path behind the items */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/5 transform -translate-y-[70px] z-0">
            {/* Pulsing overlay progress line */}
            <motion.div
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-brand-blue to-brand-purple shadow-[0_0_8px_rgba(79,142,247,0.7)]"
            />
          </div>

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {processSteps.map((step) => {
              const isSelected = activeStep === step.id;
              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className="flex flex-col items-center group cursor-pointer"
                >
                  {/* Step Connector Node */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-14 h-14 rounded-full flex items-center justify-center border-2 mb-10 transition-all duration-300 relative ${
                      isSelected
                        ? 'bg-luxury-bg border-brand-blue shadow-[0_0_20px_rgba(79,142,247,0.4)] text-white'
                        : 'bg-luxury-bg border-white/5 group-hover:border-white/20 text-gray-400'
                    }`}
                  >
                    {getIcon(step.iconName, "")}
                    {/* Tiny upper number indicator */}
                    <span className="absolute -top-1.5 -right-1.5 bg-[#171725] px-1.5 py-0.5 rounded-md text-[8px] font-mono font-bold text-[#9BBFFF] border border-white/5">
                      {step.stepNumber}
                    </span>
                  </motion.div>

                  {/* Step content card */}
                  <div
                    className={`glass-card rounded-2xl p-6 border text-center transition-all duration-300 w-full ${
                      isSelected
                        ? 'border-brand-blue/30 bg-white/5 shadow-[0_12px_24px_rgba(0,0,0,0.4)]'
                        : 'border-white/5 bg-transparent opacity-65 group-hover:opacity-100 group-hover:border-white/10'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2 font-mono">Step {step.id}</span>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed font-light line-clamp-3">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Detail Card under timelime (Show on Desktop only or as active spec) */}
        <div id="timeline-interactive-desc" className="hidden lg:block max-w-3xl mx-auto mb-12">
          {processSteps.map((step) => {
            if (activeStep !== step.id) return null;
            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                key={step.id}
                className="glass-card rounded-2xl p-6 border border-brand-blue/20 bg-brand-blue/5 text-center"
              >
                <div className="flex items-center justify-center space-x-2 text-brand-blue text-xs font-bold uppercase tracking-widest mb-2 font-mono">
                  <span>Dynamic Spotlight</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
                  <span>{step.title} Workflow</span>
                </div>
                <p className="text-sm text-gray-200 font-light leading-relaxed max-w-xl mx-auto">
                  {step.details}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Vertical Timeline (Shown on mobile/tablet) */}
        <div id="mobile-timeline" className="lg:hidden flex flex-col space-y-6 relative">
          
          {/* Vertical Connecting timeline line */}
          <div className="absolute top-4 bottom-4 left-6 w-[2px] bg-white/5 z-0">
            <div className="h-2/3 bg-gradient-to-b from-brand-blue via-brand-purple to-transparent w-full" />
          </div>

          {processSteps.map((step) => (
            <div key={step.id} className="flex space-x-4 relative z-10 items-start group">
              {/* Left Number Marker circle */}
              <div className="w-12 h-12 flex-shrink-0 bg-[#0E0E15] border border-white/5 rounded-full flex items-center justify-center text-brand-blue font-bold text-xs shadow-md">
                {step.stepNumber}
              </div>

              {/* Step context block */}
              <div className="glass-card rounded-xl p-5 border border-white/5 flex-grow group-hover:border-brand-blue/30 transition-all duration-300">
                <div className="flex items-center space-x-2 mb-2.5">
                  <div className="p-1.5 bg-white/5 rounded-lg border border-white/5 text-brand-blue">
                    {getIcon(step.iconName, "")}
                  </div>
                  <h3 className="text-base font-bold text-white uppercase">{step.title}</h3>
                </div>
                <p className="text-gray-400 text-xs font-light leading-relaxed mb-3">
                  {step.description}
                </p>
                <div className="text-[10px] text-gray-500 font-mono italic leading-relaxed border-t border-white/5 pt-2 flex items-center">
                  <ArrowDown size={10} className="mr-1 text-brand-purple" />
                  <span>{step.details}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
