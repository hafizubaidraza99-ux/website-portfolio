import { Project, Service, ProcessStep, Testimonial } from './types';

export const projects: Project[] = [
  {
    id: 1,
    name: "NovaTech Solutions",
    category: "Business Site",
    description: "Enterprise SaaS landing page and resource center for tech services.",
    tagline: "Empowering Next-Gen Digital Strategy",
    client: "NovaTech Corp",
    year: "2026",
    colors: ["from-[#1E3A8A] to-[#3B82F6]", "rgba(59, 130, 246, 0.45)"],
    details: {
      challenge: "NovaTech needed to rebrand their legacy enterprise presence to attract Series B funding. Their existing site had slow page speeds and low user retention.",
      solution: "We engineered a clean Next.js SPA styled with bespoke Tailwind glassmorphism cards and a custom content management pipeline.",
      outcome: "+40% user engagement, sub-second loads globally, and a successful $15M funding round credited partially to their ultra-sleek new digital image.",
      features: ["Dynamic CRM integration", "Interactive capabilities checklist", "Real-time query system", "Optimized media gallery"],
      tech: ["React", "Tailwind CSS", "Motion", "Lucide Icons"]
    }
  },
  {
    id: 2,
    name: "EduPrime Academy",
    category: "Academy",
    description: "Highly immersive LMS landing page and student enrollment funnel.",
    tagline: "Unlocking Human Capacity at Scale",
    client: "EduPrime Inc.",
    year: "2026",
    colors: ["from-[#5B21B6] to-[#8B5CF6]", "rgba(139, 92, 246, 0.45)"],
    details: {
      challenge: "EduPrime sought to scale course signups, but students were abandoning the manual Google Form checkout process due to bad UX.",
      solution: "We rebuilt their landing page from scratch, incorporating an intuitive instant-search course explorer and modern checkout UI with micro-animations.",
      outcome: "Successfully launched the new academy in 3 days, resulting in a 200% increase in course pre-registrations within the first week alone.",
      features: ["Custom course exploration map", "1-Click checkout simulator", "Accordion FAQ sections", "Dynamic instructor spotlights"],
      tech: ["React", "Lucide Icons", "Tailwind CSS", "Motion"]
    }
  },
  {
    id: 3,
    name: "Luxe Store",
    category: "E-commerce",
    description: "An editorial-grade minimal retail experience for premium fashion.",
    tagline: "Curation and Elegance Reimagined",
    client: "Luxe Atelier Ltd",
    year: "2026",
    colors: ["from-[#0F172A] to-[#475569]", "rgba(148, 163, 184, 0.45)"],
    details: {
      challenge: "A designer brand wanted their e-commerce storefront to match the highly refined feeling of their boutique stores.",
      solution: "We built a high-density grid catalog with smooth page-transition preloads and luxury-grade hover effects optimized for high-res imagery.",
      outcome: "2.4x increase in average basket value and immediate pickup by global fashion curators.",
      features: ["Interactive sizing guides", "Infinite collection scroll", "3D product viewer container", "Advanced cart state"],
      tech: ["React", "Tailwind CSS", "Motion"]
    }
  },
  {
    id: 4,
    name: "Dr. Sarah Clinic",
    category: "Landing Page",
    description: "Patient booking portal and multi-specialty healthcare landing page.",
    tagline: "Compassionate, Technology-Driven Care",
    client: "Dr. Sarah & Partners",
    year: "2026",
    colors: ["from-[#065F46] to-[#10B981]", "rgba(16, 185, 129, 0.45)"],
    details: {
      challenge: "Dr. Sarah's clinic had high customer acquisition costs due to friction on their telephone booking system.",
      solution: "We established a visual, high-conversion landing page with structural patient FAQs and a real-time booking selector.",
      outcome: "Booking friction reduced to zero, saving their front desk over 20 hours per week while bookings surged 65%.",
      features: ["Real-time appointment schedule module", "Specialist profiles", "Patient portal gateway", "Interactive symptom matching"],
      tech: ["React", "Tailwind CSS", "Motion", "Lucide Icons"]
    }
  },
  {
    id: 5,
    name: "FinanceFlow App",
    category: "Landing Page",
    description: "SaaS landing page with interactive portfolio and growth calculators.",
    tagline: "Take Command of Your Digital Ledger",
    client: "FinanceFlow Technologies",
    year: "2026",
    colors: ["from-[#1e1b4b] to-[#4338ca]", "rgba(79, 142, 247, 0.45)"],
    details: {
      challenge: "To stand out in the crowded fintech market, FinanceFlow needed more than screenshot galleries; they needed an interactive product representation.",
      solution: "We engineered high-fidelity interactive dashboard mockups inside the landing page, showing live compounding interest calculations.",
      outcome: "Conversion rates doubled from 4.2% to 8.9%, outperforming all standard ads expectations.",
      features: ["Interactive compounding investment calculator", "Live SVG financial progress dashboard simulation", "Multi-tier interactive pricing charts"],
      tech: ["React", "Tailwind CSS", "Motion", "Lucide Icons"]
    }
  },
  {
    id: 6,
    name: "ArchiStudio",
    category: "Portfolio",
    description: "A spatial layout architecture portfolio with multi-dimensional grids.",
    tagline: "Framing Space, Inspiring Lives",
    client: "ArchiStudio Collective",
    year: "2026",
    colors: ["from-[#78350F] to-[#D97706]", "rgba(217, 119, 6, 0.45)"],
    details: {
      challenge: "An architectural firm needed a showcase that mirrored their philosophy of light, minimalism, and precise alignment.",
      solution: "We implemented an elegant, asymmetrical CSS grid portfolio featuring full-screen image pre-loaders and minimalist spacing.",
      outcome: "Won three developer design awards and immediately landed two commercial development proposals.",
      features: ["Asymmetric masonry grid layout", "Exquisite fullscreen zoom galleries", "Project scale filtering system", "Interactive blueprint layout overlay"],
      tech: ["React", "Tailwind CSS", "Motion"]
    }
  }
];

export const services: Service[] = [
  {
    id: 1,
    title: "Landing Pages",
    description: "High converting SaaS and product landing pages engineered with speed and meticulous UX hierarchies.",
    startingPrice: "$1,499",
    features: ["A/B check ready structures", "Responsive touch optimizations", "Supercharged Core Web Vitals", "Custom visual representations"],
    iconName: "Zap"
  },
  {
    id: 2,
    title: "Business Websites",
    description: "Professional enterprise presences tailored to tell your company's story, secure leads, and command respect.",
    startingPrice: "$2,999",
    features: ["Structural CRM syncs", "Secure corporate blog panels", "Interactive capabilities showcases", "Strict security standard headers"],
    iconName: "Briefcase"
  },
  {
    id: 3,
    title: "Academy & Courses",
    description: "Robust learning pathways, elegant lesson previews, and high-conversion cohort registration systems.",
    startingPrice: "$3,499",
    features: ["Sleek video modules styling", "Interactive quiz structures", "Student testimonials integration", "Secure digital checkout gateways"],
    iconName: "GraduationCap"
  },
  {
    id: 4,
    title: "E-commerce Stores",
    description: "Editorial-grade, ultra-premium boutique stores that elevate products and convert casual visitors into repeat buyers.",
    startingPrice: "$4,499",
    features: ["High-speed cart operations", "Elegant custom checkout systems", "Dynamic variant options previews", "Secure inventory state sync"],
    iconName: "ShoppingBag"
  }
];

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    stepNumber: "01",
    title: "Discovery",
    description: "We deep-dive into your brand's unique goals, competitive edge, and ideal user demographics to align our plans.",
    iconName: "Search",
    details: "We start with a 45-minute architectural kickoff to map out your site's target conversions and structure before single-line code entry."
  },
  {
    id: 2,
    stepNumber: "02",
    title: "Design",
    description: "We construct elegant high-fidelity blueprints and design files within 24 hours, focusing on premium luxury styling.",
    iconName: "Layers",
    details: "Using modern design tokens, we craft modular visual assets, premium glass elements, and custom interactive behaviors for your review."
  },
  {
    id: 3,
    stepNumber: "03",
    title: "Development",
    description: "We translate approved mockups into pixel-perfect, clean, fast code using state-of-the-art developer standards.",
    iconName: "Code",
    details: "All animations are configured frame-by-frame with Framer Motion, and assets are strictly compressed to achieve 100/100 performance scores."
  },
  {
    id: 4,
    stepNumber: "04",
    title: "Launch",
    description: "We carefully deploy, audit, configure secure domain hosting, and guide you through easy handover systems.",
    iconName: "ExternalLink",
    details: "We run a 25-point optimization checklist covering SSL certifications, automated form check alerts, SEO metadata, and speed delivery logs."
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "They delivered our academy website in 3 days. Absolutely stunning. The class and professional caliber they brought to our online school has redefined our digital onboarding completely.",
    author: "Ahmed R.",
    role: "Founder & CEO",
    company: "EduPrime Academy",
    rating: 5
  },
  {
    id: 2,
    quote: "Best investment we made. Our conversion rate doubled within single-digit days after deploying the landing page. The level of speed, elegance, and sheer UI craftsmanship is unmatched.",
    author: "Sarah K.",
    role: "Operations Chief",
    company: "Luxe Store",
    rating: 5
  },
  {
    id: 3,
    quote: "We were stunned by the sheer precision of the development. They completed our enterprise platform with flawless glassmorphism graphics and impeccable animations that work super fast.",
    author: "James L.",
    role: "VP of Product",
    company: "FinanceFlow App",
    rating: 5
  }
];

export const techStack = [
  { name: "React", category: "Framework" },
  { name: "Next.js", category: "Framework" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Framer Motion", category: "Animation" },
  { name: "Figma", category: "Design" },
  { name: "TypeScript", category: "Language" },
  { name: "HTML5", category: "Markup" },
  { name: "CSS3", category: "Styling" },
  { name: "Webflow", category: "Platform" },
  { name: "WordPress", category: "Platform" },
  { name: "Vite", category: "Build Tool" },
  { name: "Lucide Icons", category: "Assets" },
];
