import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/constants/site';
import { WHATSAPP_URL } from '@/utils';
import { useLanguage } from '@/contexts/LanguageContext';
import { staggerContainer, fadeUp } from '@/animations/variants';

const FinalCTA: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section className="relative overflow-hidden section-padding">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600&q=80"
          alt="Luxury home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(10,22,40,0.93) 0%, rgba(10,22,40,0.80) 50%, rgba(10,22,40,0.93) 100%)' }} />
        {/* Gold glow */}
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(201,168,76,0.12) 0%, transparent 60%)' }} />
      </div>

      <div className="relative z-10 container-custom text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="flex justify-center mb-8">
            <div className="badge-gold">
              {t('cta.ready')}
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={fadeUp}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-7 leading-tight"
          >
            {language === 'en' ? "Let's Build Your" : 'உங்கள் கனவு இல்லத்தை'}
            <span className="text-gradient"> {language === 'en' ? 'Dream Home' : 'இணைந்து'} </span>
            {language === 'en' ? 'Together' : 'உருவாக்குவோம்'}
          </motion.h2>

          {/* Subtext */}
          <motion.p variants={fadeUp} className="text-white/70 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            {t('cta.desc')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Link
              to="/book-consultation"
              className="btn-gold flex items-center gap-2.5 px-9 py-4 text-base font-semibold rounded-xl w-full sm:w-auto justify-center"
            >
              {language === 'en' ? 'Book Free Consultation' : 'இலவச ஆலோசனையைத் தொடங்குங்கள்'}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href={WHATSAPP_URL()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-9 py-4 text-base font-semibold rounded-xl border border-white/30 text-white hover:border-green-400 hover:text-green-400 transition-all w-full sm:w-auto justify-center min-h-[48px]"
            >
              <MessageCircle className="w-5 h-5" />
              {t('cta.whatsapp')}
            </a>
          </motion.div>

          {/* Phone */}
          <motion.div variants={fadeUp} className="mb-16">
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="inline-flex items-center gap-2.5 text-white/60 hover:text-amber-400 transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              {t('cta.callDirect')}:
              <span className="font-semibold text-white">{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </motion.div>

          {/* Trust points */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-3 gap-8 max-w-lg mx-auto border-t border-white/10 pt-12"
          >
            {[
              { label_en: 'Free Consultation', label_ta: 'இலவச ஆலோசனை', icon: '✦' },
              { label_en: 'No Obligation Quote', label_ta: 'இலவச மதிப்பீடு', icon: '✦' },
              { label_en: 'Response within 2 hrs', label_ta: '2 மணி நேர பதில்', icon: '✦' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-base mb-2" style={{ color: '#C9A84C' }}>{item.icon}</div>
                <div className="text-xs text-white/60 leading-relaxed">
                  {language === 'en' ? item.label_en : item.label_ta}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
