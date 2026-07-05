import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { FAQS, FAQ_CATEGORIES } from '@/data/faqs';
import { Search, ChevronDown } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useLanguage } from '@/contexts/LanguageContext';

const FAQPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = FAQS.filter((faq) => {
    const matchesCat = category === 'All' || faq.category === category;
    const q = language === 'ta' && faq.questionTamil ? faq.questionTamil : faq.question;
    const a = language === 'ta' && faq.answerTamil ? faq.answerTamil : faq.answer;
    const matchesSearch = !search || q.toLowerCase().includes(search.toLowerCase()) || a.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'FAQ | JK Builders & Vasthu Consultant' : 'அடிக்கடி கேட்கப்படும் கேள்விகள் | ஜேகே பில்டர்ஸ்'}</title>
        <meta name="description" content={language === 'en' ? "Answers to 30+ frequently asked questions about construction, pricing, timelines, materials, Vasthu, and JK Builders' services." : 'கட்டுமானம், விலை நிர்ணயம், காலக்கெடு, பொருட்கள் மற்றும் வாஸ்து தொடர்பான கேள்விகளுக்கான விடைகள்.'} />
      </Helmet>

      {/* Hero */}
      <div className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="container-custom text-center relative z-10" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'Help Center' : 'உதவி மையம்'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? 'Frequently Asked Questions' : 'அடிக்கடி கேட்கப்படும் கேள்விகள்'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'Answers to the most common questions about our construction services' : 'எங்களின் கட்டுமான சேவைகள் குறித்த பொதுவான கேள்விகளுக்கான விடைகள்'}
          </motion.p>
          {/* Search */}
          <motion.div className="max-w-lg mx-auto relative" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={language === 'en' ? 'Search questions...' : 'கேள்விகளை தேடுங்கள்...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-amber-400/50 text-sm"
            />
          </motion.div>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn('px-5 py-2.5 rounded-xl text-xs font-semibold border transition-all',
                  category === cat
                    ? 'text-white border-transparent'
                    : isDark ? 'border-white/10 text-gray-400 hover:border-amber-400/30' : 'border-gray-200 text-gray-500 hover:border-amber-300')}
                style={category === cat ? { background: 'linear-gradient(135deg, #C9A84C, #9A7820)' } : {}}>
                {cat}
              </button>
            ))}
          </div>

          {/* Result count */}
          <div className={cn('text-sm mb-6 text-center', isDark ? 'text-gray-400' : 'text-gray-500')}>
            {language === 'en' ? (
              <>Showing <span style={{ color: '#C9A84C' }} className="font-bold">{filtered.length}</span> of {FAQS.length} questions</>
            ) : (
              <>{FAQS.length} கேள்விகளில் <span style={{ color: '#C9A84C' }} className="font-bold">{filtered.length}</span> காட்டப்படுகிறது</>
            )}
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto space-y-3">
            {filtered.map((faq, i) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className={cn('rounded-2xl border overflow-hidden transition-all',
                  isDark
                    ? open === i ? 'bg-[#1C2434] border-amber-400/30' : 'bg-[#1C2434] border-white/5'
                    : open === i ? 'bg-white border-amber-300/50 shadow-md' : 'bg-white border-gray-100')}>
                <button
                  className="w-full flex items-center justify-between p-5 text-left"
                  onClick={() => setOpen(open === i ? null : i)}>
                  <div className="flex-1 pr-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider opacity-60 block mb-0.5" style={{ color: '#C9A84C' }}>
                      {faq.category}
                    </span>
                    <span className={cn('font-semibold text-sm mt-1 block', isDark ? 'text-white' : 'text-gray-900', open === i && 'text-amber-500')}>
                      {language === 'ta' && faq.questionTamil ? faq.questionTamil : faq.question}
                    </span>
                  </div>
                  <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
                    <ChevronDown className="w-5 h-5 shrink-0" style={{ color: open === i ? '#C9A84C' : '#9CA3AF' }} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}>
                      <div className={cn('px-5 pb-5 text-sm leading-relaxed', isDark ? 'text-gray-300' : 'text-gray-600')}>
                        <div className={cn('border-t mb-3', isDark ? 'border-white/5' : 'border-gray-100')} />
                        {language === 'ta' && faq.answerTamil ? faq.answerTamil : faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Still have questions */}
          <div className="text-center mt-14">
            <div className={cn('inline-block p-8 rounded-3xl border', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-white border-gray-100')}>
              <div className="text-4xl mb-3">💬</div>
              <h3 className={cn('font-bold text-xl mb-2', isDark ? 'text-white' : 'text-gray-900')}>
                {language === 'en' ? 'Still have questions?' : 'இன்னும் கேள்விகள் உள்ளதா?'}
              </h3>
              <p className={cn('text-sm mb-5', isDark ? 'text-gray-400' : 'text-gray-500')}>
                {language === 'en' ? 'Our team is ready to answer any questions about your construction project.' : 'உங்கள் கட்டுமான திட்டம் பற்றிய எந்த கேள்விக்கும் எங்கள் குழு தயாராக உள்ளது.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="tel:+919842005335" className="btn-gold px-6 py-3.5 rounded-xl text-sm font-semibold">
                  {language === 'en' ? 'Call Us Now' : 'இப்போதே அழையுங்கள்'}
                </a>
                <a href="https://wa.me/919842005335" target="_blank" rel="noopener noreferrer"
                  className={cn('px-6 py-3.5 rounded-xl text-sm font-semibold border transition-all', isDark ? 'border-white/20 text-white' : 'border-gray-300 text-gray-700')}>
                  {language === 'en' ? 'WhatsApp Us' : 'வாட்ஸ்அப்பில் தொடர்புகொள்ளுங்கள்'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQPage;
