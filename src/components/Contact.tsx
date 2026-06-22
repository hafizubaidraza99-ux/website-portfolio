import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Sparkles, MessageSquare, ShieldCheck, CreditCard, Lock, Zap, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [projectType, setProjectType] = useState<'Landing' | 'Business' | 'Academy' | 'Ecommerce' | 'Other'>('Landing');
  const [budgetIndex, setBudgetIndex] = useState<number>(1);
  const [timeline, setTimeline] = useState<string>('Normal'); // Fast (3 days) or Standard (1-2 weeks)

  const budgets = [
    { label: "$1,000 - $2,000", value: 1500 },
    { label: "$2,000 - $3,500", value: 2750 },
    { label: "$3,500 - $5,000", value: 4250 },
    { label: "$5,000+", value: 7500 },
  ];

  // Base estimations based on simple client-side selection
  const getEstimatedDuration = () => {
    if (timeline === 'Fast') return '3 Days (Premium Rush)';
    switch (projectType) {
      case 'Landing': return '4-6 Days';
      case 'Business': return '7-10 Days';
      case 'Academy': return '10-14 Days';
      case 'Ecommerce': return '12-18 Days';
      default: return '1-2 Weeks';
    }
  };

  const getEstimatedPrice = () => {
    let base = 1499;
    if (projectType === 'Business') base = 2999;
    if (projectType === 'Academy') base = 3499;
    if (projectType === 'Ecommerce') base = 4499;
    if (projectType === 'Other') base = 2500;

    if (timeline === 'Fast') {
      base = Math.round(base * 1.35); // Rush charge
    }
    return base;
  };

  return (
    <section id="contact" className="py-24 bg-luxury-bg relative overflow-hidden">
      {/* Dynamic blurred radial nodes */}
      <div className="absolute top-[40%] left-[-20%] w-[500px] h-[500px] bg-brand-blue/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-20%] w-[500px] h-[500px] bg-brand-purple/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold tracking-widest text-[#4F8EF7] uppercase mb-3 flex items-center justify-center space-x-1.5"
          >
            <MessageSquare size={12} className="text-brand-blue" />
            <span>Digital Blueprint Studio</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Start Your Project
          </h2>
          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed">
            Ready to secure your custom conversion-optimized web portal? Feed our interactive planner your goals, then book directly through our official verified Fiverr Pro portal.
          </p>
        </div>

        {/* 2-Column Split: Interactive Planner + Fiverr CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 max-w-6xl mx-auto">
          
          {/* Left Panel: The Deluxe Project Calculator Dashboard */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-white/5 relative overflow-hidden flex flex-col justify-between h-full shadow-xl">
              
              {/* Subtle top background glow inside estimator */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/5 rounded-full filter blur-2xl pointer-events-none" />

              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Sparkles size={16} className="text-brand-purple animate-pulse" />
                  <span className="text-xs font-bold text-gray-200 uppercase tracking-widest font-mono">Blueprint Estimator</span>
                </div>

                {/* Question 1: System Blueprint Selection */}
                <div className="space-y-3">
                  <label className="text-xs text-gray-400 font-semibold tracking-wide uppercase">1. Website Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { key: 'Landing', label: 'Landing Page' },
                      { key: 'Business', label: 'Business Site' },
                      { key: 'Academy', label: 'Academy / LMS' },
                      { key: 'Ecommerce', label: 'E-commerce' },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setProjectType(opt.key as any)}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-medium cursor-pointer transition-all duration-300 ${
                          projectType === opt.key
                            ? 'bg-brand-blue/10 border-brand-blue text-white shadow-md'
                            : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/10'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setProjectType('Other')}
                      className={`col-span-2 py-3 px-3 rounded-xl border text-center text-xs font-medium cursor-pointer transition-all duration-300 ${
                        projectType === 'Other'
                          ? 'bg-brand-blue/10 border-brand-blue text-white'
                          : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/10'
                      }`}
                    >
                      Bespoke Customized Solution
                    </button>
                  </div>
                </div>

                {/* Question 2: Target Timeline Delivery */}
                <div className="space-y-3">
                  <label className="text-xs text-gray-400 font-semibold tracking-wide uppercase block">2. Delivery Preference</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setTimeline('Normal')}
                      className={`py-3 rounded-xl border text-xs font-medium transition-all duration-300 cursor-pointer ${
                        timeline === 'Normal'
                          ? 'bg-white/10 border-white/30 text-white'
                          : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/10'
                      }`}
                    >
                      Standard (Fast Launch)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTimeline('Fast')}
                      className={`py-3 rounded-xl border border-dotted text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                        timeline === 'Fast'
                          ? 'bg-brand-purple/15 border-brand-purple text-brand-purple shadow-[0_0_15px_rgba(139,92,246,0.2)]'
                          : 'bg-white/5 border-white/5 text-gray-400 hover:border-brand-purple/20'
                      }`}
                    >
                      🚀 Ultimate Rush (3 Days)
                    </button>
                  </div>
                </div>

                {/* Question 3: Projected Budget Bracket */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs uppercase tracking-wide">
                    <span className="text-gray-400 font-semibold">3. Targeted Budget</span>
                    <span className="text-[#9BBFFF] font-mono font-bold">{budgets[budgetIndex].label}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={budgetIndex}
                    onChange={(e) => setBudgetIndex(parseInt(e.target.value))}
                    className="w-full accent-brand-blue h-1 bg-white/10 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                    <span>Flex</span>
                    <span>Growth</span>
                    <span>Scale</span>
                    <span>Infinity</span>
                  </div>
                </div>
              </div>

              {/* Estimate Calculation Billboard */}
              <div className="mt-8 p-5 rounded-2xl bg-[#06060A] border border-white/5 space-y-4">
                <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono tracking-widest uppercase">
                  <span>Guaranteed Specs</span>
                  <span>Estimate v1.02</span>
                </div>
                
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-gray-400 font-light">Projected Cost:</span>
                  <div className="text-2xl font-black text-white font-sans flex items-baseline">
                    <span className="text-xs text-brand-blue mr-0.5">$</span>
                    {getEstimatedPrice().toLocaleString()}
                    <span className="text-[10px] text-gray-500 font-medium ml-1">USD</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline pt-2 border-t border-white/5">
                  <span className="text-xs text-gray-400 font-light">Lead Timeline:</span>
                  <span className="text-xs font-bold text-right text-brand-blue font-mono">{getEstimatedDuration()}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Panel: Luxurious Fiverr Pro Showcase & Direct Link */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-emerald-500/10 space-y-8 relative overflow-hidden flex flex-col justify-between h-full shadow-2xl">
              
              {/* Subtle green ambient backing glow matching Fiverr */}
              <div className="absolute top-[-20%] right-[-10%] w-[350px] h-[350px] bg-[#1dbf73]/5 rounded-full filter blur-[100px] pointer-events-none" />

              <div className="space-y-6">
                
                {/* Section header */}
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <ShieldCheck size={14} className="text-[#1dbf73]" />
                    <span className="text-[10px] md:text-xs font-bold tracking-wider text-[#1dbf73] uppercase">
                      VERIFIED ON FIVERR PRO
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-gray-500">100% Client Protected</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Secure Your Custom Blueprint
                  </h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    We process all orders exclusively through Fiverr's highly secured premium business framework. Click below to proceed with ultimate piece of mind.
                  </p>
                </div>

                {/* Secure checkout features list */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                  {[
                    { icon: <Lock className="text-emerald-400" size={16} />, title: "Escrow Secured Payment", desc: "Funds are securely put on hold until you approve the ready web app." },
                    { icon: <ShieldCheck className="text-emerald-400" size={16} />, title: "Certified Pro Delivery", desc: "Double-vetted professional standard matching global enterprise specifications." },
                    { icon: <CreditCard className="text-emerald-400" size={16} />, title: "Flexible Terms", desc: "Easily adjust blueprint structures, milestones, and addon assets." },
                    { icon: <Zap className="text-emerald-400" size={16} />, title: "3 Day Delivery Available", desc: "Select high-priority VIP production times directly during ordering." },
                  ].map((feat, idx) => (
                    <div key={idx} className="flex space-x-3 items-start p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className="p-2 rounded-lg bg-[#1dbf73]/10 border border-[#1dbf73]/20 flex-shrink-0 mt-0.5">
                        {feat.icon}
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-white tracking-wide">{feat.title}</h4>
                        <p className="text-[10px] text-gray-400 leading-relaxed font-light">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Estimate Reflection */}
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-xs text-gray-300 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Your Selected Blueprint: <strong className="text-white font-medium">{projectType} Website</strong></span>
                  </div>
                  <span className="text-emerald-400 font-mono font-bold">${getEstimatedPrice()} USD</span>
                </div>

              </div>

              {/* Magnificent GIANT Hire on Fiverr Button */}
              <div className="pt-6">
                <a
                  href="https://pro.fiverr.com/s/EgGQNK7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full relative group/btn flex items-center justify-between px-6 py-4 rounded-full bg-[#1dbf73] hover:bg-[#159a5d] text-white font-extrabold text-sm md:text-base uppercase tracking-wider shadow-[0_12px_24px_rgba(29,191,115,0.4)] hover:shadow-[0_16px_32px_rgba(29,191,115,0.6)] hover:-translate-y-1 transition-all duration-300 transform"
                  id="hire-on-fiverr-btn"
                >
                  <span className="flex items-center space-x-2 font-black">
                    <span>Hire on Fiverr</span>
                    <Sparkles size={16} className="text-white fill-white animate-pulse" />
                  </span>
                  
                  <span className="flex items-center space-x-1.5 py-1 px-3 bg-black/20 rounded-full text-xs font-semibold tracking-normal lowercase">
                    <span>pro.fiverr.com</span>
                    <ExternalLink size={12} className="transform group-hover/btn:translate-x-0.5 transition-transform" />
                  </span>
                </a>

                <p className="text-[10px] font-mono text-gray-500 text-center mt-4">
                  ✓ Secure redirection opens instantly in a new browser tab.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
