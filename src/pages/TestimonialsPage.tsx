import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Star, Quote, MessageCircle, Play } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';
import { useTheme } from '@/contexts/ThemeContext';
import { cn, WHATSAPP_URL } from '@/utils';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useLanguage } from '@/contexts/LanguageContext';

const TestimonialsPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Client Testimonials | JK Builders & Vasthu Consultant' : 'வாடிக்கையாளர் மதிப்புரைகள் | ஜேகே பில்டர்ஸ் & வாஸ்து ஆலோசகர்'}</title>
        <meta name="description" content={language === 'en' ? 'Read reviews and testimonials from 20+ homeowners who built their dream houses and commercial spaces with JK Builders in Tamil Nadu.' : 'தமிழ்நாட்டில் ஜேகே பில்டர்ஸ் மூலம் தங்களது கனவு இல்லங்கள் மற்றும் வணிக இடங்களை கட்டிய வாடிக்கையாளர்களின் மதிப்புரைகள்.'} />
      </Helmet>

      {/* Hero */}
      <div className="relative" style={{ background: 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="container-custom text-center relative z-10" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'Reviews' : 'மதிப்புரைகள்'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? 'What Our Clients Say' : 'வாடிக்கையாளர்கள் கூறுபவை'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'Real stories from 500+ happy families and businesses who built with us' : 'எங்களுடன் இணைந்து கட்டிய 500+ மகிழ்ச்சியான குடும்பங்களின் உண்மை அனுபவங்கள்'}
          </motion.p>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          {/* Rating Summary Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className={cn('p-6 rounded-2xl border text-center', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100 shadow-sm')}>
              <div className="text-5xl font-bold font-serif mb-2" style={{ color: '#C9A84C' }}>4.9</div>
              <div className="flex justify-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-current" style={{ color: '#C9A84C' }} />
                ))}
              </div>
              <div className={cn('text-sm', isDark ? 'text-gray-400' : 'text-gray-500')}>
                {language === 'en' ? 'Average Rating from 500+ projects' : '500+ திட்டங்களின் சராசரி மதிப்பீடு'}
              </div>
            </div>
            <div className={cn('p-6 rounded-2xl border text-center', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100 shadow-sm')}>
              <div className="text-5xl font-bold font-serif mb-2" style={{ color: '#C9A84C' }}>98%</div>
              <div className="text-lg font-semibold mb-1" style={{ color: isDark ? '#fff' : '#0A1628' }}>
                {language === 'en' ? 'On-Time Handover' : 'சரியான நேரத்தில் ஒப்படைப்பு'}
              </div>
              <div className={cn('text-sm', isDark ? 'text-gray-400' : 'text-gray-500')}>
                {language === 'en' ? 'Projects completed per planned schedule' : 'திட்டமிட்டபடி முடிக்கப்பட்ட திட்டங்கள்'}
              </div>
            </div>
            <div className={cn('p-6 rounded-2xl border text-center', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100 shadow-sm')}>
              <div className="text-5xl font-bold font-serif mb-2" style={{ color: '#C9A84C' }}>100%</div>
              <div className="text-lg font-semibold mb-1" style={{ color: isDark ? '#fff' : '#0A1628' }}>
                {language === 'en' ? 'Quality Materials' : 'தரமான பொருட்கள்'}
              </div>
              <div className={cn('text-sm', isDark ? 'text-gray-400' : 'text-gray-500')}>
                {language === 'en' ? 'Strict verification & testing checklists' : 'கடுமையான சரிபார்ப்பு மற்றும் சோதனை முறைகள்'}
              </div>
            </div>
          </div>

          {/* Testimonials list */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}>
            {TESTIMONIALS.map((t, i) => {
              const displayReview = language === 'ta' && t.reviewTamil ? t.reviewTamil : t.review;
              const displayProjectType = language === 'ta' && t.projectTypeTamil ? t.projectTypeTamil : t.projectType;
              const displayLocation = language === 'ta' && t.locationTamil ? t.locationTamil : t.location;

              return (
                <motion.div
                  key={t.id}
                  variants={fadeUp}
                  className={cn('card-premium p-8 flex flex-col justify-between h-full', isDark && 'border-white/5')}>
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <Quote className="w-8 h-8 opacity-20" style={{ color: '#C9A84C' }} />
                      <div className="flex gap-0.5">
                        {[...Array(t.rating)].map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-current" style={{ color: '#C9A84C' }} />
                        ))}
                      </div>
                    </div>
                    <p className={cn('text-sm leading-relaxed mb-6', isDark ? 'text-gray-300' : 'text-gray-600')}>
                      "{displayReview}"
                    </p>
                  </div>

                  <div>
                    <div className={cn('border-t pt-4 mb-4 flex items-center justify-between', isDark ? 'border-white/5' : 'border-gray-100')}>
                      <span className={cn('text-xs', isDark ? 'text-gray-500' : 'text-gray-400')}>{t.date}</span>
                      <span className="text-xs font-semibold" style={{ color: '#C9A84C' }}>{displayProjectType}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover shrink-0 border" style={{ borderColor: '#C9A84C' }} />
                      <div className="flex-1 min-w-0">
                        <div className={cn('font-semibold text-sm truncate', isDark ? 'text-white' : 'text-gray-900')}>{t.name}</div>
                        <div className={cn('text-xs truncate', isDark ? 'text-gray-400' : 'text-gray-500')}>{displayLocation}</div>
                      </div>
                      {t.videoUrl && (
                        <a href={t.videoUrl} target="_blank" rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0" style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Callout */}
          <div className="mt-16 text-center">
            <div className={cn('inline-block p-8 rounded-3xl border max-w-2xl', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100')}>
              <h3 className={cn('font-bold text-xl mb-3', isDark ? 'text-white' : 'text-gray-900')}>
                {language === 'en' ? 'Ready to construct your home?' : 'உங்கள் வீட்டை உருவாக்க தயாராகிவிட்டீர்களா?'}
              </h3>
              <p className={cn('text-sm mb-6', isDark ? 'text-gray-400' : 'text-gray-500')}>
                {language === 'en' ? 'Join 500+ happy families. Schedule a site visit or ask for references to speak with our clients directly.' : '500+ மகிழ்ச்சியான குடும்பங்களுடன் இணையுங்கள். தளம் பார்வையிட திட்டமிடுங்கள் அல்லது வாடிக்கையாளர்களின் குறிப்புகளைக் கேளுங்கள்.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href={WHATSAPP_URL('Hi JK Builders, I would like to build a new home and speak with some of your past clients.')} target="_blank" rel="noopener noreferrer"
                  className="btn-gold px-6 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                  <MessageCircle className="w-4 h-4" /> {language === 'en' ? 'Ask for Client References' : 'வாடிக்கையாளர் குறிப்புகளைக் கேட்க'}
                </a>
                <Link to="/book-consultation" className={cn('px-6 py-3 rounded-xl text-sm font-semibold border flex items-center justify-center', isDark ? 'border-white/20 text-white' : 'border-gray-300 text-gray-700')}>
                  {language === 'en' ? 'Book Free Consultation' : 'இலவச ஆலோசனையை முன்பதிவு செய்ய'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TestimonialsPage;
