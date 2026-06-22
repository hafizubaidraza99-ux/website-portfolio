import { useState, useEffect, useRef, ReactNode } from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle, Clock, Star } from 'lucide-react';

interface StatItem {
  id: number;
  targetValue: number;
  suffix: string;
  label: string;
  icon: ReactNode;
}

export default function Stats() {
  const [stats, setStats] = useState([
    { id: 1, current: 0, target: 50, suffix: "+", label: "Websites Built", icon: <Award className="text-brand-blue" size={24} /> },
    { id: 2, current: 0, target: 100, suffix: "%", label: "Client Satisfaction", icon: <CheckCircle className="text-brand-purple" size={24} /> },
    { id: 3, current: 0, target: 3, suffix: " Day", label: "Avg Delivery Time", icon: <Clock className="text-brand-blue" size={24} /> },
    { id: 4, current: 0, target: 5, suffix: "★", label: "Rated Services", icon: <Star className="text-amber-400 fill-amber-400" size={22} /> }
  ]);

  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 1500; // ms
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameRate);
    let currentFrame = 0;

    const timer = setInterval(() => {
      currentFrame++;
      const progress = currentFrame / totalFrames;
      // easeOutExpo function
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setStats(prevStats =>
        prevStats.map(stat => {
          const val = Math.round(stat.target * easeProgress);
          return {
            ...stat,
            current: Math.min(val, stat.target)
          };
        })
      );

      if (currentFrame >= totalFrames) {
        clearInterval(timer);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [hasAnimated]);

  return (
    <section id="stats" className="py-12 bg-luxury-bg relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          ref={containerRef}
          className="glass-card rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-8 p-8 md:p-10 border border-white/5 relative overflow-hidden"
          id="stats-panel"
        >
          {/* Decorative faint glow inside the stats bar */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-brand-blue/5 rounded-full filter blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-purple/5 rounded-full filter blur-2xl pointer-events-none" />

          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex flex-col items-center text-center ${
                idx < stats.length - 1 ? 'md:border-r border-white/5' : ''
              } ${
                idx === 1 ? 'border-r border-white/5 md:border-r' : ''
              } px-4 py-2 relative group`}
            >
              {/* Icon Container */}
              <div className="mb-4 p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-brand-blue/30 group-hover:bg-brand-blue/5 transition-all duration-300">
                {stat.icon}
              </div>

              {/* Stat Value */}
              <div className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-2 font-sans flex items-baseline">
                <span>{stat.current}</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple font-extrabold ml-0.5">
                  {stat.suffix}
                </span>
              </div>

              {/* Label */}
              <div className="text-xs md:text-sm text-gray-400 font-medium uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
