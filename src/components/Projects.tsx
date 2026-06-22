import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ExternalLink, X, Check, Laptop, Sparkles, Code2, Layers3 } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Render a high-fidelity visual mockup of the website wireframe inside the card image area
  const renderCardMockup = (project: Project) => {
    switch (project.id) {
      case 1: // NovaTech Solutions - Business
        return (
          <div className="w-full h-full p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="flex items-center space-x-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="h-4 w-32 bg-white/5 rounded-full border border-white/5 flex items-center justify-center">
                <span className="text-[7px] text-gray-500 tracking-wider">novatech.io/strategy</span>
              </div>
              <div className="w-3.5 h-3.5 rounded bg-white/5" />
            </div>
            
            <div className="grid grid-cols-12 gap-2 my-auto">
              {/* Main side content */}
              <div className="col-span-8 flex flex-col justify-center space-y-1.5">
                <div className="h-3 w-28 bg-[#4F8EF7]/40 rounded" />
                <div className="h-5 w-44 bg-white/90 rounded font-bold" />
                <div className="h-2 w-36 bg-gray-500/20 rounded" />
                <div className="h-4 w-16 bg-[#4F8EF7]/20 border border-[#4F8EF7]/30 rounded-full mt-1" />
              </div>

              {/* Graphical illustration on right */}
              <div className="col-span-4 flex items-center justify-center">
                <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-white/10 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-2 rounded-lg bg-black/40 border border-white/5 flex items-center justify-center">
                    <Laptop size={18} className="text-brand-blue" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-10 h-10 bg-[#3B82F6]/30 rounded-full filter blur-md" />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-[8px] text-gray-500 pt-2 border-t border-white/5">
              <span>✦ Enterprise Digital</span>
              <span className="flex items-center text-brand-blue">Active API <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-1 animate-pulse" /></span>
            </div>
          </div>
        );
      case 2: // EduPrime Academy - LMS
        return (
          <div className="w-full h-full p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="flex items-center space-x-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              <div className="h-4 w-32 bg-white/5 rounded-full flex items-center justify-center">
                <span className="text-[7px] text-gray-400">eduprime.org/dashboard</span>
              </div>
              <div className="w-2 h-2 rounded bg-brand-purple" />
            </div>

            {/* Courses interactive wireframe */}
            <div className="space-y-2 my-auto">
              <div className="flex justify-between items-center">
                <div className="h-2.5 w-16 bg-white/10 rounded" />
                <div className="h-2 w-10 bg-brand-purple/20 rounded-full border border-brand-purple/30" />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-1.5 rounded bg-white/5 border border-white/5 flex flex-col space-y-1">
                    <div className="h-5 w-full bg-gradient-to-br from-brand-purple/20 to-indigo-900/10 rounded-sm" />
                    <div className="h-1.5 w-8 bg-gray-400/35 rounded" />
                    <div className="h-1 w-full bg-white/5 rounded-sm" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[7px] text-gray-500 pt-1.5 border-t border-white/5">
              <span>📚 14 Course Modules Active</span>
              <span className="text-brand-purple">100% Online</span>
            </div>
          </div>
        );
      case 3: // Luxe Store - Luxury E-commerce
        return (
          <div className="w-full h-full p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-[9px] uppercase tracking-widest text-white/50 font-semibold">L U X E</span>
              <div className="h-3 w-16 bg-white/5 rounded-full" />
              <div className="w-3 h-3 rounded-full border border-white/20 flex items-center justify-center" />
            </div>

            {/* Premium editorial luxury layout */}
            <div className="grid grid-cols-2 gap-3 my-auto">
              <div className="relative aspect-square bg-gradient-to-b from-gray-700/20 to-gray-900/40 rounded border border-white/5 flex items-center justify-center overflow-hidden">
                <div className="absolute top-1 left-1 px-1 bg-white text-[5px] text-black font-semibold rounded">NEW</div>
                <div className="w-8 h-8 rounded-full bg-slate-400/20 shadow-inner" />
              </div>
              <div className="flex flex-col justify-center space-y-1.5">
                <div className="text-[7px] tracking-widest text-[#9BBFFF] uppercase">Autumn 2026</div>
                <div className="h-3.5 w-18 bg-white/90 rounded" />
                <div className="h-2 w-14 bg-gray-500/20 rounded" />
                <div className="h-4 w-12 bg-white text-black text-[6px] font-bold rounded flex items-center justify-center">
                  BUY NOW
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-[7px] text-gray-600 border-t border-white/5 pt-1.5">
              <span>⚡ Ultra-fast Stripe Gateway</span>
              <span>USD $450.00</span>
            </div>
          </div>
        );
      case 4: // Dr. Sarah Clinic - Medical Clinic
        return (
          <div className="w-full h-full p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="flex items-center space-x-1">
                <span className="text-[9px] font-bold text-emerald-400">Dr. Sarah</span>
                <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <div className="h-3.5 w-24 bg-white/5 rounded-full border border-white/5" />
            </div>

            {/* Clinic wireframe layout */}
            <div className="grid grid-cols-3 gap-2 my-auto">
              <div className="col-span-2 flex flex-col justify-center space-y-1 px-1">
                <div className="h-3 w-full bg-white/90 rounded" />
                <div className="h-1.5 w-20 bg-gray-500/20 rounded" />
                <div className="h-2.5 w-16 bg-emerald-500/20 border border-emerald-500/30 rounded flex items-center justify-center">
                  <span className="text-[5px] text-emerald-400 font-semibold">BOOK NOW</span>
                </div>
              </div>
              <div className="relative rounded-lg bg-gradient-to-tr from-emerald-990/20 to-emerald-500/10 border border-white/5 flex items-center justify-center p-1">
                <div className="w-full h-full rounded bg-black/60 flex items-center justify-center text-emerald-400 text-[8px]">
                  ✚
                </div>
              </div>
            </div>

            <div className="flex justify-between text-[7px] text-gray-500 border-t border-white/5 pt-1.5">
              <span>✓ Verified Healthcare Portal</span>
              <span>Open today</span>
            </div>
          </div>
        );
      case 5: // FinanceFlow App - Fintech SaaS
        return (
          <div className="w-full h-full p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/5 pb-11">
              <div className="h-3 w-20 bg-white/5 rounded-full" />
              <div className="flex space-x-1">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-blue/30" />
                <div className="w-2.5 h-2.5 rounded-full bg-brand-purple/30" />
              </div>
            </div>

            {/* Compounding Interest Chart visual */}
            <div className="relative h-12 w-full my-auto overflow-hidden rounded bg-black/20 border border-white/5 p-1 flex flex-col justify-between">
              <div className="flex justify-between text-[5px] text-gray-500">
                <span>INVESTMENT FORECAST</span>
                <span className="text-brand-blue font-bold">+28.4% ARR</span>
              </div>
              {/* Simple stylized SVG outline for visual polish */}
              <svg className="w-full h-6 text-brand-blue/60" viewBox="0 0 100 30" fill="none" preserveAspectRatio="none">
                <path d="M0,30 Q20,20 40,25 T80,10 T100,2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M0,30 Q20,20 40,25 T80,10 T100,2 L100,30 L0,30 Z" fill="url(#blue-grad)" opacity="0.1" />
                <defs>
                  <linearGradient id="blue-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F8EF7" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="flex justify-between items-center text-[7px] text-gray-500 pt-1.5 border-t border-white/5">
              <span>🔒 256-bit Secure Gateway</span>
              <span className="text-brand-blue">Active</span>
            </div>
          </div>
        );
      case 6: // ArchiStudio - Spatial architect
        return (
          <div className="w-full h-full p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-[7px] tracking-widest text-yellow-500 font-semibold uppercase">A R C H I</span>
              <div className="w-3 h-3 bg-white/5 rounded" />
            </div>

            {/* Asymmetrical elegant grid wireframe */}
            <div className="grid grid-cols-12 gap-1.5 my-auto">
              <div className="col-span-5 h-11 bg-gradient-to-br from-amber-600/20 to-amber-900/10 rounded-sm border border-white/5 flex items-center justify-center">
                <span className="text-[7px] text-white/20">01</span>
              </div>
              <div className="col-span-7 flex flex-col justify-between space-y-1">
                <div className="h-5 bg-gradient-to-tr from-amber-500/5 to-amber-900/20 rounded-sm border border-white/5 flex items-center justify-center">
                  <span className="text-[5px] text-white/10">02</span>
                </div>
                <div className="h-5 bg-black/40 rounded-sm border border-white/5 flex items-center justify-center">
                  <span className="text-[5px] text-white/20">03</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-[7px] text-gray-500 pt-1.5 border-t border-white/5">
              <span>✦ Minimalist Architecture Exhibit</span>
              <span className="text-amber-500">Candid Specs</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="work" className="py-24 bg-luxury-bg relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-widest text-[#4F8EF7] uppercase mb-3 flex items-center justify-center space-x-1.5"
          >
            <Layers3 size={12} className="text-brand-blue" />
            <span>Featured Portfolio</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Our Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed"
          >
            Every website we engineer is custom designed, blazing fast, and optimized specifically to drive engagement.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              layoutId={`project-card-${project.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              key={project.id}
              className="glass-card rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(79,142,247,0.15)] transition-all duration-500 border border-white/5 hover:border-brand-blue/35 flex flex-col group relative"
              id={`project-card-${project.id}`}
            >
              {/* Gradient & Visual Interactive Mockup Area */}
              <div className="relative aspect-[16/10] bg-slate-950 flex items-center justify-center overflow-hidden border-b border-white/5">
                {/* Colored Glowing Radial backdrop */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${project.colors[0]} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_10%,rgba(10,10,15,0.85)_100%)]" />
                
                {/* High fidelity mini wireframe card content */}
                <div className="relative w-5/6 h-5/6 rounded-xl border border-white/10 bg-black/60 overflow-hidden shadow-2xl transform group-hover:scale-105 group-hover:translate-y-1 transition-all duration-500">
                  {renderCardMockup(project)}
                </div>
              </div>

              {/* Informative Base */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  {/* Category Tag */}
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider text-[#9BBFFF] bg-brand-blue/10 border border-brand-blue/15 uppercase mb-3">
                    {project.category}
                  </span>
                  
                  {/* Project Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-blue transition-colors duration-300">
                    {project.name}
                  </h3>
                  
                  {/* Short Description */}
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>
                </div>

                {/* View Project Action Link */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:text-brand-blue transition-all duration-300 relative group/link pb-1 self-start"
                >
                  <span>View Project</span>
                  <ArrowRight size={14} className="transform group-hover/link:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Luxury Immersive Project Detail Slider/Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
              id="modal-overlay"
            />
            
            <motion.div
              layoutId={`project-card-${selectedProject.id}`}
              initial={{ opacity: 0, scale: 0.95, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="fixed inset-y-4 right-0 lg:right-4 w-full md:w-[650px] lg:w-[750px] bg-[#0E0E15] z-50 border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-2xl h-[calc(100vh-32px)]"
              id="project-detail-modal"
            >
              {/* Header bar */}
              <div className="flex items-center justify-between p-6 border-b border-white/5 bg-[#0A0A0F]">
                <div>
                  <span className="text-[10px] font-semibold text-[#9BBFFF] uppercase tracking-widest">Case Study</span>
                  <h3 className="text-2xl font-bold text-white flex items-center space-x-2 mt-1">
                    <span>{selectedProject.name}</span>
                    <span className="h-1 w-1 bg-brand-blue rounded-full" />
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5"
                  aria-label="Close Modal"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Scrollable specs */}
              <div className="flex-grow overflow-y-auto p-6 md:p-8 space-y-8 no-scrollbar">
                
                {/* Giant Mockup Panel inside Modal */}
                <div className="relative aspect-[16/9] w-full rounded-2xl bg-[#08080C] border border-white/5 flex items-center justify-center overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-tr ${selectedProject.colors[0]} opacity-20`} />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_10%,rgba(10,10,15,0.95)_100%)]" />
                  
                  {/* Miniature Device Wrapper */}
                  <div className="relative w-11/12 h-[82%] rounded-xl border border-white/10 bg-black/75 overflow-hidden shadow-2xl">
                    {renderCardMockup(selectedProject)}
                  </div>
                </div>

                {/* Grid Metadata */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-0.5">Category</span>
                    <span className="text-xs font-semibold text-white">{selectedProject.category}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-0.5">Year</span>
                    <span className="text-xs font-semibold text-white">{selectedProject.year}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-0.5">Client</span>
                    <span className="text-xs font-semibold text-white">{selectedProject.client}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-0.5">Tagline</span>
                    <span className="text-xs font-semibold text-brand-blue truncate block">{selectedProject.tagline}</span>
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-[#8B5CF6] uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
                      <Layers3 size={11} />
                      <span>The Challenge</span>
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed font-light">
                      {selectedProject.details.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
                      <Code2 size={11} />
                      <span>Our Solution</span>
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed font-light">
                      {selectedProject.details.solution}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
                      <Sparkles size={11} />
                      <span>The Outcome</span>
                    </h4>
                    <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-sm text-[#A7F3D0] leading-relaxed font-medium">
                      {selectedProject.details.outcome}
                    </div>
                  </div>
                </div>

                {/* Features & Stacks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {selectedProject.details.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs text-gray-400 font-light">
                          <Check size={12} className="text-brand-blue mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Tech Applied</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.details.tech.map((techItem, idx) => (
                        <span key={idx} className="px-2.5 py-1 text-[10px] font-mono text-gray-300 bg-white/5 border border-white/10 rounded-md">
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Footer interactive checkout simulator */}
              <div className="p-6 border-t border-white/5 bg-[#06060A] flex items-center justify-between">
                <span className="text-xs text-gray-400">Ready to build something similar?</span>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full text-xs font-semibold tracking-wider flex items-center space-x-1.5 transition-colors shadow-lg"
                >
                  <span>Build This Blueprint</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
