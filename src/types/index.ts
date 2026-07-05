// TypeScript interfaces for JK Builders website

export interface Service {
  id: string;
  slug: string;
  title: string;
  titleTamil?: string;
  subtitle: string;
  subtitleTamil?: string;
  icon: string;
  image: string;
  heroImage: string;
  description: string;
  descriptionTamil?: string;
  benefits: string[];
  benefitsTamil?: string[];
  process: ProcessStep[];
  timeline: string;
  startingPrice: string;
  priceUnit: string;
  priceUnitTamil?: string;
  category: string;
  featured: boolean;
  relatedServices: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  titleTamil?: string;
  description: string;
  descriptionTamil?: string;
  duration?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  titleTamil?: string;
  subtitle: string;
  subtitleTamil?: string;
  location: string;
  locationTamil?: string;
  type: 'Residential' | 'Commercial' | 'Villa' | 'Renovation';
  style: 'Modern' | 'Luxury' | 'Traditional' | 'Contemporary';
  status: 'Completed' | 'Ongoing' | 'Upcoming';
  plotSize: string;
  builtUpArea: string;
  floors: number;
  bedrooms: number;
  bathrooms: number;
  budget: string;
  completionDate: string;
  constructionPeriod: string;
  featured: boolean;
  heroImage: string;
  images: string[];
  description: string;
  descriptionTamil?: string;
  scopeOfWork: string[];
  materialsUsed: string[];
  challenges: string;
  solutions: string;
  clientName: string;
  clientReview: string;
  clientReviewTamil?: string;
  clientRating: number;
  tags: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  locationTamil?: string;
  projectType: string;
  projectTypeTamil?: string;
  rating: number;
  review: string;
  reviewTamil?: string;
  image: string;
  projectImage: string;
  date: string;
  videoUrl?: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  titleTamil?: string;
  excerpt: string;
  excerptTamil?: string;
  category: string;
  author: string;
  authorImage: string;
  readTime: string;
  publishDate: string;
  image: string;
  featured: boolean;
  tags: string[];
  content: string;
  contentTamil?: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
  questionTamil?: string;
  answerTamil?: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  project?: string;
}

export interface LeadForm {
  name: string;
  phone: string;
  email: string;
  location: string;
  serviceType: string;
  budget: string;
  message: string;
}

export interface ConsultationForm {
  name: string;
  phone: string;
  email: string;
  location: string;
  constructionType: string;
  budget: string;
  preferredDate: string;
  message: string;
}

export interface SiteVisitForm {
  name: string;
  phone: string;
  email: string;
  plotLocation: string;
  projectType: string;
  preferredDate: string;
  preferredTime: string;
  requirements: string;
}

export interface CalculatorResult {
  minCost: number;
  maxCost: number;
  duration: string;
  materialGrade: string;
  recommendations: string[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface TrustIndicator {
  icon: string;
  title: string;
  description: string;
}
