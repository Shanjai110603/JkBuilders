import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/data/blog';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, User } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useLanguage } from '@/contexts/LanguageContext';

const CATEGORY_TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    All: 'All',
    Budget: 'Budget',
    Vasthu: 'Vasthu',
    Design: 'Design',
    Construction: 'Construction'
  },
  ta: {
    All: 'அனைத்தும்',
    Budget: 'பட்ஜெட்',
    Vasthu: 'வாஸ்து',
    Design: 'வடிவமைப்பு',
    Construction: 'கட்டுமானம்'
  }
};

const BlogPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [category, setCategory] = useState('All');

  const filtered = category === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category);
  const featured = BLOG_POSTS.find((p) => p.featured);
  const rest = filtered.filter((p) => p !== featured);

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Blog | JK Builders – Construction Tips, Vasthu, Architecture' : 'வலைப்பதிவு | ஜேகே பில்டர்ஸ் – கட்டுமான உதவிக்குறிப்புகள், வாஸ்து'}</title>
        <meta name="description" content={language === 'en' ? 'Expert articles on construction, architecture, interior design, Vasthu, budgeting, and home building in Tamil Nadu by JK Builders.' : 'கட்டுமானம், கட்டிடக்கலை, உள்துறை வடிவமைப்பு, வாஸ்து மற்றும் பட்ஜெட் பற்றிய நிபுணத்துவ கட்டுரைகள்.'} />
      </Helmet>

      {/* Hero */}
      <div className="relative" style={{ background: 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="container-custom text-center" style={{ paddingTop: '144px', paddingBottom: '80px' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'Construction Insights' : 'கட்டுமான நுண்ணறிவு'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? 'Expert Construction Knowledge' : 'நிபுணர் கட்டுமான அறிவு'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'Tips, guides, and insights from our experienced construction team' : 'எங்கள் அனுபவம் வாய்ந்த கட்டுமான குழுவின் உதவிக்குறிப்புகள் மற்றும் வழிகாட்டிகள்'}
          </motion.p>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          {/* Featured Article */}
          {featured && category === 'All' && (
            <Link to={`/blog/${featured.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                className={cn('card-premium overflow-hidden group mb-14', isDark && 'border-white/5')}>
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="relative overflow-hidden" style={{ minHeight: '280px' }}>
                    <img src={featured.image} alt={featured.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-4 left-4">
                      <span className="text-xs px-3 py-1 rounded-full font-semibold text-white" style={{ background: '#C9A84C' }}>
                        {language === 'en' ? 'Featured' : 'சிறப்புப்பகுதி'}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full mb-4 inline-block" style={{ background: 'rgba(201,168,76,0.1)', color: '#C9A84C' }}>
                      {CATEGORY_TRANSLATIONS[language][featured.category] || featured.category}
                    </span>
                    <h2 className={cn('font-serif font-bold text-2xl mb-4 leading-tight', isDark ? 'text-white' : 'text-gray-900')}>
                      {featured.title}
                    </h2>
                    <p className={cn('text-sm leading-relaxed mb-6', isDark ? 'text-gray-400' : 'text-gray-500')}>{featured.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs mb-6" style={{ color: '#C9A84C' }}>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featured.readTime}</span>
                      <span>{featured.publishDate}</span>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-semibold" style={{ color: '#C9A84C' }}>
                      {language === 'en' ? 'Read Full Article' : 'முழு கட்டுரையை வாசிக்க'} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </motion.div>
            </Link>
          )}

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn('px-5 py-2.5 rounded-xl text-xs font-semibold border transition-all',
                  category === cat ? 'text-white border-transparent' : isDark ? 'border-white/10 text-gray-400' : 'border-gray-200 text-gray-500')}
                style={category === cat ? { background: 'linear-gradient(135deg, #C9A84C, #9A7820)' } : {}}>
                {CATEGORY_TRANSLATIONS[language][cat] || cat}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {(category === 'All' ? rest : filtered).map((post, i) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}>
                  <Link to={`/blog/${post.slug}`}>
                    <motion.div whileHover={{ y: -6 }} className={cn('card-premium overflow-hidden group h-full', isDark && 'border-white/5')}>
                      <div className="relative overflow-hidden aspect-video">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                        <div className="absolute top-3 left-3">
                          <span className="text-xs px-2.5 py-1 rounded-full font-semibold text-white" style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                            {CATEGORY_TRANSLATIONS[language][post.category] || post.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-3 text-xs mb-4" style={{ color: '#C9A84C' }}>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                          <span>{post.publishDate}</span>
                        </div>
                        <h3 className={cn('font-bold text-base leading-snug mb-3 line-clamp-2', isDark ? 'text-white' : 'text-gray-900')}>{post.title}</h3>
                        <p className={cn('text-xs leading-relaxed line-clamp-2 mb-5', isDark ? 'text-gray-400' : 'text-gray-500')}>{post.excerpt}</p>
                        <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: '#C9A84C' }}>
                          {language === 'en' ? 'Read More' : 'மேலும் படிக்க'} <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </motion.div>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
