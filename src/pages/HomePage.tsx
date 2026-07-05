import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSection from '@/components/sections/HeroSection';
import TrustIndicators from '@/components/sections/TrustIndicators';
import AboutPreview from '@/components/sections/AboutPreview';
import ServicesOverview from '@/components/sections/ServicesOverview';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import CostEstimatorPreview from '@/components/sections/CostEstimatorPreview';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import LatestBlog from '@/components/sections/LatestBlog';
import FAQPreview from '@/components/sections/FAQPreview';
import FinalCTA from '@/components/sections/FinalCTA';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import ProcessPreview from '@/components/sections/ProcessPreview';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>JK Builders & Vasthu Consultant | Premium Construction in Udumalpet, Tamil Nadu</title>
        <meta name="description" content="JK Builders – Premium residential and commercial construction in Udumalpet, Tamil Nadu. 20+ years experience, 250+ projects, turnkey construction, villa construction, interior design, and Vasthu consultation." />
        <meta name="keywords" content="construction company udumalpet, builders tamil nadu, residential construction udumalpet, villa construction pollachi, turnkey construction tamil nadu, vasthu consultant, home builders udumalpet" />
        <meta property="og:title" content="JK Builders & Vasthu Consultant | Premium Construction in Udumalpet" />
        <meta property="og:description" content="Building dream homes with quality, trust, and precision. 250+ projects completed across Tamil Nadu." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://jkbuilders.in" />
        <link rel="canonical" href="https://jkbuilders.in" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "JK Builders & Vasthu Consultant",
          "description": "Premium construction company in Udumalpet, Tamil Nadu",
          "telephone": "+91-98420-05335",
          "email": "jkbuildersudumalai@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Udumalpet",
            "addressRegion": "Tamil Nadu",
            "addressCountry": "IN"
          },
          "sameAs": [
            "https://www.instagram.com/jkbuildersudumalai/",
            "https://www.facebook.com/people/Jkbuilders-Jk/61586985183946/"
          ]
        })}</script>
      </Helmet>

      <HeroSection />
      <TrustIndicators />
      <AboutPreview />
      <ServicesOverview />
      <WhyChooseUs />
      <FeaturedProjects />
      <ProcessPreview />
      <CostEstimatorPreview />
      <TestimonialsSection />
      <LatestBlog />
      <FAQPreview />
      <FinalCTA />
    </>
  );
};

export default HomePage;
