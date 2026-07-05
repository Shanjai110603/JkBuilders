import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Building2, KeyRound, Castle, PenTool, Layers, Wrench, Sofa, RefreshCw, Compass, FileCheck } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useLanguage } from '@/contexts/LanguageContext';

const iconMap: Record<string, React.ElementType> = {
  Home, Building2, KeyRound, Castle, PenTool, Layers, Wrench, Sofa, RefreshCw, Compass, FileCheck,
};

const ServicesPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Our Services | JK Builders & Vasthu Consultant' : 'எங்கள் சேவைகள் | ஜேகே பில்டர்ஸ் & வாஸ்து ஆலோசகர்'}</title>
        <meta name="description" content={language === 'en' ? 'Explore all 11 construction services by JK Builders — from residential and commercial construction to interior design, Vasthu consultation, and building approval.' : 'ஜேகே பில்டர்ஸ் வழங்கும் 11 கட்டுமான சேவைகள் — குடியிருப்பு மற்றும் வணிக கட்டுமானம் முதல் உள்துறை வடிவமைப்பு, வாஸ்து ஆலோசனை.'} />
      </Helmet>

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container-custom text-center relative z-10" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'What We Offer' : 'நாங்கள் வழங்குபவை'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? 'Complete Construction Services' : 'முழுமையான கட்டுமான சேவைகள்'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'From design to handover — 11 specialized services under one roof' : 'வரைபடம் முதல் சாவி ஒப்படைப்பு வரை — ஒரே கூரையின் கீழ் 11 சிறப்பு சேவைகள்'}
          </motion.p>
        </div>
      </div>

      {/* Services Grid */}
      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon] || Home;
              const displayTitle = language === 'ta' && service.titleTamil ? service.titleTamil : service.title;
              const displayDescription = language === 'ta' && service.descriptionTamil ? service.descriptionTamil : service.description;
              const displayPriceUnit = language === 'ta' && service.priceUnitTamil ? service.priceUnitTamil : service.priceUnit;

              return (
                <Link key={service.id} to={`/services/${service.slug}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -6 }}
                    className={cn('group overflow-hidden rounded-2xl border h-full transition-all', isDark ? 'bg-[#1C2434] border-white/5 hover:border-amber-400/30 hover:shadow-xl' : 'bg-white border-gray-100 hover:shadow-xl hover:border-amber-200')}>
                    {/* Service Image */}
                    <div className="relative overflow-hidden aspect-video">
                      <img src={service.image} alt={displayTitle} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.7), transparent)' }} />
                      {service.featured && (
                        <div className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded-full font-semibold text-white" style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                          {language === 'en' ? 'Popular' : 'பிரபலமானது'}
                        </div>
                      )}
                      <div className="absolute bottom-4 left-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(201,168,76,0.2)', backdropFilter: 'blur(8px)' }}>
                          <Icon className="w-5 h-5" style={{ color: '#E8C97A' }} />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h2 className={cn('font-bold text-lg mb-1.5', isDark ? 'text-white' : 'text-gray-900')}>{displayTitle}</h2>
                      <p className={cn('text-sm leading-relaxed mb-4 line-clamp-3', isDark ? 'text-gray-400' : 'text-gray-500')}>{displayDescription}</p>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs mb-0.5" style={{ color: '#C9A84C' }}>{language === 'en' ? 'Starting from' : 'தொடக்க விலை'}</div>
                          <div className="font-bold text-sm" style={{ color: '#C9A84C' }}>{service.startingPrice} <span className="font-normal text-xs">{displayPriceUnit}</span></div>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: '#C9A84C' }}>
                          {language === 'en' ? 'Explore' : 'விவரங்கள்'} <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
