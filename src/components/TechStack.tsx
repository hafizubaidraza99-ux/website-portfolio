import { Code } from 'lucide-react';
import { techStack } from '../data';

export default function TechStack() {
  // Triple the list to ensure there's absolutely enough length for endless gapless horizontal scroll on ultra-wide monitors
  const infiniteList = [...techStack, ...techStack, ...techStack];

  return (
    <section id="tech-stack" className="py-20 bg-luxury-bg border-y border-white/5 relative overflow-hidden">
      {/* Soft gradient covers to mask ends for clean faded look */}
      <div className="absolute top-0 left-0 h-full w-24 sm:w-48 bg-gradient-to-r from-luxury-bg to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 h-full w-24 sm:w-48 bg-gradient-to-l from-luxury-bg to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-10">
        <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
          <Code size={11} className="text-brand-blue" />
          <span className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase">Core Architecture</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">Built With Modern Tech</h2>
      </div>

      {/* Infinite scrolling viewport */}
      <div className="w-full overflow-hidden flex whitespace-nowrap relative">
        <div className="flex space-x-6 animate-infinite-scroll hover:[animation-play-state:paused] py-4 cursor-pointer">
          {infiniteList.map((tech, idx) => (
            <div
              key={idx}
              className="inline-flex items-center space-x-2.5 px-6 py-3.5 bg-white/5 hover:bg-brand-blue/10 border border-white/10 hover:border-brand-blue/30 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 transform hover:-translate-y-0.5 group"
            >
              {/* Decorative Tech Icon Dot */}
              <span className={`w-2 h-2 rounded-full ${
                tech.category === 'Framework' ? 'bg-brand-blue shadow-[0_0_8px_#4F8EF7]' :
                tech.category === 'Styling' ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' :
                tech.category === 'Animation' ? 'bg-brand-purple shadow-[0_0_8px_#8B5CF6]' :
                tech.category === 'Language' ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]' :
                'bg-blue-400 shadow-[0_0_8px_#60a5fa]'
              }`} />
              
              <span className="text-xs font-bold text-white tracking-wide">{tech.name}</span>
              
              <span className="text-[9px] text-gray-500 font-mono group-hover:text-white/60 transition-colors uppercase">
                {tech.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
