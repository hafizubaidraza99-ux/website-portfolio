export interface Project {
  id: number;
  name: string;
  category: 'Landing Page' | 'Business Site' | 'Academy' | 'E-commerce' | 'Portfolio';
  description: string;
  tagline: string;
  client: string;
  year: string;
  colors: string[]; // Custom gradient definition
  demoUrl?: string;
  details: {
    challenge: string;
    solution: string;
    outcome: string;
    features: string[];
    tech: string[];
  };
}

export interface Service {
  id: number;
  title: string;
  description: string;
  startingPrice: string;
  features: string[];
  iconName: string;
}

export interface ProcessStep {
  id: number;
  stepNumber: string;
  title: string;
  description: string;
  iconName: string;
  details: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  avatarUrl?: string;
}
