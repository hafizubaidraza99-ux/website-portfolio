import { Laptop, Send, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-[#06060A] border-t border-white/5 pt-20 pb-12 relative overflow-hidden">
      {/* Subtle bottom glows */}
      <div className="absolute bottom-0 left-[10%] w-[250px] h-[250px] bg-brand-blue/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14 mb-16">
          
          {/* Column 1: Brand Pitch */}
          <div className="flex flex-col space-y-4">
            <span className="text-xl font-bold tracking-tight text-white flex items-center">
              WebCraft
              <span className="text-brand-blue font-bold text-3xl ml-0.5 leading-none">.</span>
            </span>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              We design and engineer bespoke, high-conversion web portals powered by clean modular code, luxury styling, and fast performance.
            </p>
            <div className="pt-2 text-xs text-gray-400 font-mono flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Studio: hello@webcraft.studio</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-5">WebCraft</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home Base', href: '#home' },
                { name: 'Featured Work', href: '#work' },
                { name: 'What We Build', href: '#services' },
                { name: 'Our Workflow', href: '#process' },
                { name: 'Start a Project', href: '#contact' },
              ].map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-xs text-gray-500 hover:text-white transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services Offered */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-5 font-sans">Blueprints</h4>
            <ul className="space-y-3">
              {[
                { name: 'High-Converting Landing Pages' },
                { name: 'Professional Enterprise Presence' },
                { name: 'Immersive Academies & LMS' },
                { name: 'Luxury Editorial E-commerce' },
              ].map((service, idx) => (
                <li key={idx} className="text-xs text-gray-500 font-light">
                  {service.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter or dynamic sign up input */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Stay Inspired</h4>
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              Receive raw insights once a month detailing web design patterns that actively double conversions.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center space-x-2">
              <input
                type="email"
                placeholder="email@domain.com"
                required
                className="bg-[#0E0E15] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-blue duration-200 flex-grow"
              />
              <button
                type="submit"
                className="p-2.5 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-xl transition-colors shrink-0"
                aria-label="Subscribe"
              >
                <Send size={12} />
              </button>
            </form>
          </div>

        </div>

        {/* Separator line */}
        <hr className="border-white/5 mb-8" />

        {/* Bottom bar detailing terms and credits */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[11px] text-gray-600 font-mono">
            &copy; {currentYear} WebCraft Dev Studio. All Rights Reserved.
          </div>

          <div className="text-[11px] text-gray-600 font-mono flex items-center space-x-1">
            <span>Designed & developed with</span>
            <Heart size={10} className="text-rose-500 animate-pulse" />
            <span>by</span>
            <span className="text-gray-400 font-semibold hover:text-brand-blue transition-colors cursor-pointer">WebCraft</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
