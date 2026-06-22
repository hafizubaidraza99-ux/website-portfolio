import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const headline = "We Build Websites That Actually Convert";
  const words = headline.split(" ");

  // Container variants for staggered word reveal
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const wordVars = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 px-6"
    >
      {/* Background Flowing Glowing Blobs (Blue + Purple) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-[250px] sm:w-[350px] md:w-[450px] h-[250px] sm:h-[350px] md:h-[440px] bg-brand-blue/15 rounded-full filter blur-[70px] sm:blur-[100px] animate-blob z-0" />
        <div className="absolute bottom-[20%] right-[10%] w-[250px] sm:w-[380px] md:w-[480px] h-[250px] sm:h-[380px] md:h-[480px] bg-brand-purple/15 rounded-full filter blur-[70px] sm:blur-[100px] animate-blob animation-delay-2000 z-0" />
        <div className="absolute top-[50%] left-[45%] w-[180px] sm:w-[280px] h-[180px] sm:h-[280px] bg-blue-400/10 rounded-full filter blur-[60px] sm:blur-[90px] animate-blob animation-delay-4000 z-0" />
      </div>

      {/* Grid Pattern overlay for depth */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]" 
        style={{ maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)' }}
      />

      <div className="max-w-5xl mx-auto text-center z-10 relative">
        {/* Sparkle Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-blue/10 border border-brand-blue/20 mb-8"
          id="hero-badge"
        >
          <Sparkles size={14} className="text-brand-blue animate-pulse" />
          <span className="text-[11px] md:text-xs font-semibold tracking-widest text-[#9BBFFF] uppercase">
            ✦ AI-Powered Development
          </span>
        </motion.div>

        {/* Headline Word-by-word Reveal */}
        <motion.h1
          variants={containerVars}
          initial="hidden"
          animate="visible"
          id="hero-headline"
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 max-w-4xl mx-auto flex flex-wrap justify-center"
        >
          {words.map((word, index) => (
            <motion.span
              variants={wordVars}
              key={index}
              className={`inline-block mr-3 sm:mr-4 md:mr-5 mb-1 sm:mb-2 ${
                word.toLowerCase() === 'convert'
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-blue-400 to-brand-purple font-extrabold drop-shadow-[0_4px_12px_rgba(79,142,247,0.35)]'
                  : ''
              }`}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: "easeOut" }}
          id="hero-subtext"
          className="text-sm sm:text-base md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed font-light px-4"
        >
          Premium website development powered by AI and clean code.{" "}
          <span className="text-gray-200 font-medium">Fast.</span>{" "}
          <span className="text-gray-200 font-medium">Beautiful.</span>{" "}
          <span className="text-brand-blue font-medium">Results-driven.</span>
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          id="hero-ctas"
        >
          <a
            href="#work"
            className="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-semibold tracking-wider text-white bg-brand-blue hover:bg-brand-blue/90 shadow-[0_12px_24px_rgba(79,142,247,0.4)] hover:shadow-[0_16px_32px_rgba(79,142,247,0.5)] transition-all duration-300 transform hover:-translate-y-1 text-center"
          >
            View Our Work
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-semibold tracking-wider text-white bg-white/5 border border-white/10 hover:border-brand-blue hover:bg-brand-blue/5 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2 text-center"
          >
            <span>Start a Project</span>
            <ArrowRight size={16} className="text-brand-blue" />
          </a>
        </motion.div>
      </div>

      {/* Luxury Bottom Fading mask */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-luxury-bg to-transparent pointer-events-none" />
    </section>
  );
}
