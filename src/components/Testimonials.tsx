import { motion } from 'motion/react';
import { Quote, Star, MessageSquare } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-luxury-bg relative overflow-hidden">
      {/* Decorative colored glow spheres */}
      <div className="absolute top-[20%] left-[-10%] w-[380px] h-[380px] bg-brand-blue/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[380px] h-[380px] bg-brand-purple/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold tracking-widest text-[#4F8EF7] uppercase mb-3 flex items-center justify-center space-x-1.5"
          >
            <MessageSquare size={12} className="text-brand-blue" />
            <span>Success Stories</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            What Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed"
          >
            Read reviews from brand founders and operations managers who transformed their conversions with our high-end development service.
          </motion.p>
        </div>

        {/* 3 Grid Layout */}
        <div id="testimonials-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              key={test.id}
              className="glass-card rounded-2xl p-8 border border-white/5 hover:border-brand-purple/30 hover:shadow-[0_15px_30px_rgba(139,92,246,0.08)] transition-all duration-500 flex flex-col justify-between relative group"
            >
              {/* Double Quotes Icon floating in corner */}
              <div className="absolute top-6 right-8 text-white/5 group-hover:text-brand-purple/10 transition-colors duration-300 pointer-events-none">
                <Quote size={56} className="rotate-180" />
              </div>

              {/* Card Body */}
              <div className="space-y-6">
                
                {/* Five Star rating */}
                <div className="flex space-x-1 flex-row">
                  {[...Array(test.rating)].map((_, sIdx) => (
                    <Star key={sIdx} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Main Quote text */}
                <p className="text-gray-200 text-sm md:text-base leading-relaxed italic font-light relative z-10">
                  "{test.quote}"
                </p>
              </div>

              {/* Author & Client Metadata block */}
              <div className="flex items-center space-x-3.5 pt-6 mt-8 border-t border-white/5 relative z-10">
                <div className="aspect-square w-10 h-10 rounded-full bg-gradient-to-br from-[#1E293B] to-[#3B426B] border border-white/10 flex items-center justify-center font-bold text-xs text-white/75 shadow-sm">
                  {test.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide group-hover:text-brand-purple transition-colors duration-200">
                    {test.author}
                  </h4>
                  <p className="text-[10px] text-gray-500 font-medium">
                    {test.role}, <span className="text-gray-400">{test.company}</span>
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
