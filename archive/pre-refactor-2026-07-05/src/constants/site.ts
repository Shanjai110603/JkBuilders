// Site Configuration & Constants

export const SITE_CONFIG = {
  name: 'JK Builders & Vasthu Consultant',
  shortName: 'JK Builders',
  tagline: 'Building Dream Homes with Quality, Trust & Precision',
  description:
    'Premium residential and commercial construction company in Udumalpet, Tamil Nadu. Expert in turnkey projects, villa construction, interior design, and Vasthu consultation.',
  phone: '+91 98420 05335',
  phoneSecondary: '+91 82489 06429',
  phoneDisplay: '+91 98420 05335',
  email: 'jkbuildersudumalai@gmail.com',
  emailDisplay: 'jkbuildersudumalai@gmail.com',
  address: 'Udumalpet, Tamil Nadu – 642 126',
  city: 'Udumalpet',
  state: 'Tamil Nadu',
  country: 'India',
  pincode: '642 126',
  mapUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.123!2d77.2511!3d10.5951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9b8d123456789%3A0xabcdef!2sUdumalpet%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  whatsapp: '919842005335',
  whatsappMessage:
    'Hello JK Builders, I would like to know more about constructing my dream home.',
  instagram: 'https://www.instagram.com/jkbuildersudumalai/',
  facebook:
    'https://www.facebook.com/people/Jkbuilders-Jk/61586985183946/',
  businessHours: [
    { day: 'Monday – Saturday', time: '9:00 AM – 7:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 4:00 PM' },
  ],
  founded: 2004,
  yearsExperience: 20,
};

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Residential Construction', href: '/services/residential-construction' },
      { label: 'Commercial Construction', href: '/services/commercial-construction' },
      { label: 'Turnkey Projects', href: '/services/turnkey-construction' },
      { label: 'Villa Construction', href: '/services/villa-construction' },
      { label: 'Architectural Planning', href: '/services/architectural-planning' },
      { label: 'House Elevation Design', href: '/services/house-elevation-design' },
      { label: 'Structural Engineering', href: '/services/structural-engineering' },
      { label: 'Interior Design', href: '/services/interior-design' },
      { label: 'Renovation & Remodeling', href: '/services/renovation-remodeling' },
      { label: 'Vasthu Consultation', href: '/services/vasthu-consultation' },
      { label: 'Building Approval', href: '/services/building-approval' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export const STATS = [
  { value: 20, suffix: '+', label: 'Years Experience' },
  { value: 250, suffix: '+', label: 'Projects Completed' },
  { value: 500, suffix: '+', label: 'Happy Families' },
  { value: 100, suffix: '%', label: 'Customer Satisfaction' },
];

export const SERVICE_AREAS = [
  {
    name: 'Udumalpet',
    distance: 'Head Office',
    slug: 'udumalpet',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80',
  },
  {
    name: 'Pollachi',
    distance: '35 km',
    slug: 'pollachi',
    image: 'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=400&q=80',
  },
  {
    name: 'Palani',
    distance: '40 km',
    slug: 'palani',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80',
  },
  {
    name: 'Dharapuram',
    distance: '45 km',
    slug: 'dharapuram',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80',
  },
  {
    name: 'Tiruppur',
    distance: '55 km',
    slug: 'tiruppur',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&q=80',
  },
  {
    name: 'Coimbatore',
    distance: '70 km',
    slug: 'coimbatore',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80',
  },
];
