import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Clock, ArrowRight, Home, Building2, KeyRound, Castle, PenTool, Layers, Wrench, Sofa, RefreshCw, Compass, FileCheck } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { staggerContainer, fadeUp } from '@/animations/variants';
import FinalCTA from '@/components/sections/FinalCTA';
import { useLanguage } from '@/contexts/LanguageContext';

const iconMap: Record<string, React.ElementType> = {
  Home, Building2, KeyRound, Castle, PenTool, Layers, Wrench, Sofa, RefreshCw, Compass, FileCheck,
};

const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const service = SERVICES.find((s) => s.slug === slug);
  const related = SERVICES.filter((s) => s.slug !== slug && service?.relatedServices.includes(s.slug)).slice(0, 3);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔧</div>
          <h2 className="font-bold text-2xl mb-4">
            {language === 'en' ? 'Service not found' : 'சேவை கண்டறியப்படவில்லை'}
          </h2>
          <Link to="/services" className="btn-gold px-6 py-3.5 rounded-xl text-sm font-semibold">
            {language === 'en' ? 'View All Services' : 'அனைத்து சேவைகளையும் காண்க'}
          </Link>
        </div>
      </div>
    );
  }

  const Icon = iconMap[service.icon] || Home;
  const displayTitle = language === 'ta' && service.titleTamil ? service.titleTamil : service.title;
  const displaySubtitle = language === 'ta' && service.subtitleTamil ? service.subtitleTamil : service.subtitle;
  const displayDescription = language === 'ta' && service.descriptionTamil ? service.descriptionTamil : service.description;
  const displayPriceUnit = language === 'ta' && service.priceUnitTamil ? service.priceUnitTamil : service.priceUnit;

  return (
    <>
      <Helmet>
        <title>{displayTitle} | {language === 'en' ? 'JK Builders Services' : 'ஜேகே பில்டர்ஸ் சேவைகள்'}</title>
        <meta name="description" content={displayDescription} />
      </Helmet>

      {/* Hero */}
      <div className="relative h-[55vh] min-h-[380px] overflow-hidden">
        <img src={service.heroImage} alt={displayTitle} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.4) 60%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 container-custom pb-10">
          <Link to="/services" className="inline-flex items-center gap-1.5 text-white/60 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> {language === 'en' ? 'All Services' : 'அனைத்து சேவைகளும்'}
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(201,168,76,0.2)', border: '1px solid rgba(201,168,76,0.3)' }}>
              <Icon className="w-6 h-6" style={{ color: '#E8C97A' }} />
            </div>
            {service.featured && (
              <span className="text-xs px-2.5 py-1 rounded-full font-semibold text-white" style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                {language === 'en' ? 'Most Popular' : 'மிகவும் பிரபலமானது'}
              </span>
            )}
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mb-2">{displayTitle}</h1>
          <p className="text-white/70 text-lg">{displaySubtitle}</p>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              <div className={cn('card-premium p-8', isDark && 'border-white/5')}>
                <h2 className={cn('font-bold text-xl mb-3', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Service Overview' : 'சேவை கண்ணோட்டம்'}
                </h2>
                <p className={cn('text-sm leading-relaxed', isDark ? 'text-gray-300' : 'text-gray-600')}>{displayDescription}</p>
              </div>

              {/* Benefits */}
              <div className={cn('card-premium p-8', isDark && 'border-white/5')}>
                <h2 className={cn('font-bold text-xl mb-4', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Key Benefits' : 'முக்கிய நன்மைகள்'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#C9A84C' }} />
                      <span className={cn('text-sm', isDark ? 'text-gray-300' : 'text-gray-600')}>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className={cn('card-premium p-8', isDark && 'border-white/5')}>
                <h2 className={cn('font-bold text-xl mb-6', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Our Process' : 'எங்கள் முறைமை'}
                </h2>
                <div className="space-y-4">
                  {service.process.map((step, i) => {
                    const displayStepTitle = language === 'ta' && step.titleTamil ? step.titleTamil : step.title;
                    const displayStepDesc = language === 'ta' && step.descriptionTamil ? step.descriptionTamil : step.description;

                    return (
                      <div key={i} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0" style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                            {step.step}
                          </div>
                          {i < service.process.length - 1 && <div className="w-px flex-1 mt-1" style={{ background: 'rgba(201,168,76,0.2)' }} />}
                        </div>
                        <div className={cn('pb-4', i < service.process.length - 1 ? 'pb-6' : '')}>
                          <div className={cn('font-semibold text-sm mb-1', isDark ? 'text-white' : 'text-gray-900')}>{displayStepTitle}</div>
                          <div className={cn('text-sm leading-relaxed', isDark ? 'text-gray-400' : 'text-gray-500')}>{displayStepDesc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Pricing Card */}
              <div className="p-8 rounded-2xl border border-amber-400/30" style={{ background: isDark ? 'rgba(201,168,76,0.05)' : 'rgba(201,168,76,0.05)' }}>
                <h3 className={cn('font-bold text-lg mb-1', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Starting From' : 'தொடக்க விலை'}
                </h3>
                <div className="text-3xl font-bold font-serif mb-0.5" style={{ color: '#C9A84C' }}>{service.startingPrice}</div>
                <div className={cn('text-xs mb-4', isDark ? 'text-gray-400' : 'text-gray-500')}>{displayPriceUnit}</div>
                <div className="flex items-center gap-2 text-sm mb-4">
                  <Clock className="w-4 h-4" style={{ color: '#C9A84C' }} />
                  <span className={cn(isDark ? 'text-gray-300' : 'text-gray-700')}>{service.timeline}</span>
                </div>
                <Link to="/book-consultation" className="btn-gold flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold">
                  {language === 'en' ? 'Get Free Quote' : 'இலவச மதிப்பீடு பெறுங்கள்'}
                </Link>
              </div>

              {/* Related Services */}
              {related.length > 0 && (
                <div className={cn('card-premium p-6', isDark && 'border-white/5')}>
                  <h3 className={cn('font-bold text-sm mb-4', isDark ? 'text-white' : 'text-gray-900')}>
                    {language === 'en' ? 'Related Services' : 'தொடர்புடைய சேவைகள்'}
                  </h3>
                  <div className="space-y-2">
                    {related.map((s) => {
                      const RelIcon = iconMap[s.icon] || Home;
                      const displayRelTitle = language === 'ta' && s.titleTamil ? s.titleTamil : s.title;

                      return (
                        <Link key={s.id} to={`/services/${s.slug}`}
                          className={cn('flex items-center gap-3 p-3 rounded-xl transition-colors', isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50')}>
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(201,168,76,0.1)' }}>
                            <RelIcon className="w-4 h-4" style={{ color: '#C9A84C' }} />
                          </div>
                          <span className={cn('text-sm', isDark ? 'text-gray-300' : 'text-gray-700')}>{displayRelTitle}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quick Contact */}
              <div className={cn('card-premium p-6', isDark && 'border-white/5')}>
                <h3 className={cn('font-bold text-sm mb-2', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Have Questions?' : 'கேள்விகள் உள்ளதா?'}
                </h3>
                <p className={cn('text-xs mb-4', isDark ? 'text-gray-400' : 'text-gray-500')}>
                  {language === 'en' ? 'Call or WhatsApp our experts for instant answers.' : 'உடனடி பதில்களுக்கு எங்கள் நிபுணர்களை அழைக்கவும் அல்லது வாட்ஸ்அப் செய்யவும்.'}
                </p>
                <a href="tel:+919842005335" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold border transition-all" style={{ borderColor: 'rgba(201,168,76,0.3)', color: '#C9A84C' }}>
                  +91 98420 05335
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
};

export default ServiceDetailPage;
