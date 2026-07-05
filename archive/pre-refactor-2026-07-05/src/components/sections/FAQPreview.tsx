import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQS } from '@/data/faqs';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/utils';

const FAQPreview: React.FC = () => {
  const { isDark } = useTheme();
  const { language, t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);
  const preview = FAQS.slice(0, 6);

  // Translate category label
  const getTranslatedCategory = (cat: string): string => {
    if (language === 'en') return cat;
    if (cat === 'General') return 'பொதுவானவை';
    if (cat === 'Pricing') return 'கட்டணம் & செலவு';
    if (cat === 'Quality') return 'பொருட்களின் தரம்';
    if (cat === 'Timelines') return 'கால அளவு';
    if (cat === 'Vasthu') return 'வாஸ்து சாஸ்திரம்';
    return cat;
  };

  return (
    <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-white')}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Header */}
          <motion.div
            className="lg:col-span-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}>
            <motion.span variants={fadeUp} className="section-label">FAQ</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">
              {language === 'en' ? 'Common Questions' : 'அடிக்கடி கேட்கப்படும்'}
              <br />
              {language === 'en' ? 'Answered' : 'கேள்விகள் & பதில்கள்'}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle mb-8">
              {language === 'en'
                ? 'Get instant answers to the most frequently asked questions about our construction services, pricing, timelines, and processes.'
                : 'எங்கள் கட்டுமான சேவைகள், கட்டண முறைகள், திட்ட கால அளவு மற்றும் வழிமுறைகள் பற்றிய பொதுவான கேள்விகளுக்கான பதில்களைப் பெறுங்கள்.'}
            </motion.p>
            <motion.p variants={fadeUp} className={cn('text-sm mb-10', isDark ? 'text-gray-400' : 'text-gray-500')}>
              {language === 'en'
                ? "Have a specific question that's not answered here? Our team is just a call or WhatsApp away."
                : 'இங்கு விடை அளிக்கப்படாத தனிப்பயன் கேள்விகள் ஏதேனும் உள்ளதா? எங்களை நேரடியாக அழைக்கலாம்.'}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <Link to="/faq"
                className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold">
                {language === 'en' ? 'All 30+ FAQs' : 'அனைத்து 30+ கேள்விகள்'}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact"
                className={cn(
                  'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border transition-all min-h-[48px]',
                  isDark ? 'border-white/20 text-white hover:border-amber-400' : 'border-gray-300 text-gray-700 hover:border-amber-400'
                )}>
                {language === 'en' ? 'Ask a Question' : 'கேள்வி கேட்க'}
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: Accordion */}
          <motion.div
            className="lg:col-span-7 space-y-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}>
            {preview.map((faq, i) => (
              <motion.div
                key={faq.id}
                variants={fadeUp}
                className={cn(
                  'rounded-2xl border overflow-hidden transition-all duration-200',
                  isDark
                    ? open === i ? 'bg-[#1C2434] border-amber-400/30' : 'bg-[#1C2434] border-white/5'
                    : open === i ? 'bg-[#FAFAF9] border-amber-300/50 shadow-md' : 'bg-[#FAFAF9] border-gray-100'
                )}>
                <button
                  className="w-full flex items-center justify-between p-6 text-left"
                  onClick={() => setOpen(open === i ? null : i)}>
                  <div className="flex-1 pr-4">
                    <span className="text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full"
                      style={{ background: 'rgba(201,168,76,0.1)', color: '#C9A84C' }}>
                      {getTranslatedCategory(faq.category)}
                    </span>
                    <span className={cn(
                      'font-semibold text-sm mt-2 block transition-colors',
                      isDark ? 'text-white' : 'text-gray-900',
                      open === i && 'text-amber-500'
                    )}>
                      {language === 'en' ? faq.question : faq.questionTamil || faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: open === i ? 180 : 0 }}
                    transition={{ duration: 0.25 }}>
                    <ChevronDown className="w-5 h-5" style={{ color: open === i ? '#C9A84C' : '#9CA3AF' }} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}>
                      <div className={cn(
                        'px-6 pb-6 text-sm leading-relaxed border-t pt-5',
                        isDark ? 'text-gray-300 border-white/5' : 'text-gray-600 border-gray-100'
                      )}>
                        {language === 'en' ? faq.answer : faq.answerTamil || faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQPreview;
