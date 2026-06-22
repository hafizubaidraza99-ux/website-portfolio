import { motion } from 'motion/react';
import { Zap, Briefcase, GraduationCap, ShoppingBag, Check } from 'lucide-react';
import { services } from '../data';

export default function Services() {
  // Simple icon component lookup
  const getIcon = (name: string, className: string) => {
    switch (name) {
      case 'Zap':
        return <Zap className={className} size={24} />;
      case 'Briefcase':
        return <Briefcase className={className} size={24} />;
      case 'GraduationCap':
        return <GraduationCap className={className} size={24} />;
      case 'ShoppingBag':
        return <ShoppingBag className={className} size={24} />;
      default:
        return <Zap className={className} size={24} />;
    }
  };

  return (
    <section id="services" className="py-24 bg-luxury-bg relative overflow-hidden">
      {/* Decorative Background Blur to enrich section mood */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] bg-brand-purple/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-brand-blue/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-widest text-brand-purple uppercase mb-3 flex items-center justify-center space-x-1.5"
          >
            <Zap size={12} className="text-brand-purple" />
            <span>Our Expertise</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            What We Build
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed"
          >
            Engineered to perfection. We develop digital vessels that represent your brand with unmatched sophistication and speed.
          </motion.p>
        </div>

        {/* 2x2 Services Grid */}
        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              key={service.id}
              className="glass-card rounded-2xl p-8 md:p-10 border border-white/5 hover:border-brand-blue/30 hover:shadow-[0_15px_30px_rgba(79,142,247,0.08)] transition-all duration-500 flex flex-col justify-between group"
            >
              <div>
                {/* Icon & Details */}
                <div className="flex items-center justify-between mb-8">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 group-hover:bg-brand-blue/10 group-hover:border-brand-blue/30 transition-all duration-300">
                    {getIcon(service.iconName, "text-white group-hover:text-brand-blue transition-colors duration-300")}
                  </div>
                  {/* Price Badge */}
                  <span className="px-4 py-2 rounded-full text-xs font-semibold tracking-wider text-brand-blue bg-brand-blue/10 border border-brand-blue/20">
                    Starting at {service.startingPrice}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-blue transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-8 font-light">
                  {service.description}
                </p>

                {/* Core Features list */}
                <div className="space-y-3 pt-6 border-t border-white/5">
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-medium">Included as standard:</span>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-2 text-xs text-gray-300 font-light">
                        <Check size={12} className="text-brand-blue flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-8 mt-10">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center space-x-2 py-3 border border-white/5 group-hover:border-brand-blue/30 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-white transition-all duration-300 text-center text-xs font-semibold tracking-wider text-gray-300 hover:shadow-[0_10px_20px_rgba(79,142,247,0.2)]"
                >
                  <span>Request Custom Brief</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
