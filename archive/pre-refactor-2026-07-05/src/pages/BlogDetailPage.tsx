import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, User, Calendar, Tag, Share2, Facebook, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { useScrollProgress } from '@/hooks';
import { useLanguage } from '@/contexts/LanguageContext';

const CATEGORY_TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    Budget: 'Budget',
    Vasthu: 'Vasthu',
    Design: 'Design',
    Construction: 'Construction'
  },
  ta: {
    Budget: 'பட்ஜெட்',
    Vasthu: 'வாஸ்து',
    Design: 'வடிவமைப்பு',
    Construction: 'கட்டுமானம்'
  }
};

const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const progress = useScrollProgress();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const related = BLOG_POSTS.filter((p) => p.slug !== slug && p.category === post?.category).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">📰</div>
          <h2 className="font-bold text-2xl mb-2">
            {language === 'en' ? 'Article not found' : 'கட்டுரை கண்டறியப்படவில்லை'}
          </h2>
          <Link to="/blog" className="btn-gold px-6 py-3.5 rounded-xl text-sm font-semibold inline-block mt-4">
            {language === 'en' ? 'Browse Blog' : 'வலைப்பதிவை உலாவுக'}
          </Link>
        </div>
      </div>
    );
  }

  const displayTitle = language === 'ta' && post.titleTamil ? post.titleTamil : post.title;
  const displayExcerpt = language === 'ta' && post.excerptTamil ? post.excerptTamil : post.excerpt;
  const displayContent = language === 'ta' && post.contentTamil ? post.contentTamil : post.content;

  return (
    <>
      <Helmet>
        <title>{displayTitle} | {language === 'en' ? 'JK Builders Blog' : 'ஜேகே பில்டர்ஸ் வலைப்பதிவு'}</title>
        <meta name="description" content={displayExcerpt} />
      </Helmet>

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-1" style={{ background: '#1C2434' }}>
        <div className="h-full transition-all duration-100" style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #C9A84C, #E8C97A)' }} />
      </div>

      {/* Hero */}
      <div className="relative pt-16 h-[50vh] min-h-[350px] overflow-hidden">
        <img src={post.image} alt={displayTitle} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.95) 0%, rgba(10,22,40,0.5) 60%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 container-custom pb-8">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-white/60 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> {language === 'en' ? 'All Articles' : 'அனைத்து கட்டுரைகளும்'}
          </Link>
          <span className="block text-xs font-bold mb-2 px-2.5 py-1 rounded-full w-fit" style={{ background: 'rgba(201,168,76,0.2)', color: '#E8C97A' }}>
            {CATEGORY_TRANSLATIONS[language][post.category] || post.category}
          </span>
          <h1 className="font-serif text-2xl md:text-4xl font-bold text-white mb-3 max-w-3xl leading-tight">
            {displayTitle}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-white/60 text-xs">
            <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.publishDate}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
          </div>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Article Content */}
            <div className="lg:col-span-2">
              <div className={cn('card-premium p-6 md:p-10', isDark && 'border-white/5')}>
                {/* Excerpt */}
                <p className="text-base leading-relaxed mb-6 font-medium" style={{ color: '#C9A84C' }}>
                  {displayExcerpt}
                </p>

                {/* Content */}
                <div className="prose-jk" dangerouslySetInnerHTML={{
                  __html: displayContent
                    .replace(/## (.*)/g, '<h2>$1</h2>')
                    .replace(/### (.*)/g, '<h3 style="font-size:1.2rem;font-weight:600;margin:1.5rem 0 0.75rem;">$1</h3>')
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\*(.*?)\*/g, '<em>$1</em>')
                    .replace(/\n\n/g, '</p><p>')
                    .replace(/^/, '<p>')
                    .replace(/$/, '</p>')
                    .replace(/\| (.*?) \|/g, (m) => m)
                }} />

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t" style={{ borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6' }}>
                  {post.tags.map((tag) => (
                    <span key={tag} className={cn('text-xs px-3 py-1 rounded-full border', isDark ? 'border-white/10 text-gray-400 bg-white/5' : 'border-gray-200 text-gray-500 bg-gray-50')}>
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Share */}
                <div className="flex items-center gap-3 mt-6">
                  <span className={cn('text-sm font-medium', isDark ? 'text-gray-300' : 'text-gray-600')}>
                    {language === 'en' ? 'Share:' : 'பகிர்:'}
                  </span>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ background: '#1877F2' }}>
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href={`https://wa.me/?text=${encodeURIComponent(displayTitle + ' ' + window.location.href)}`} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ background: '#25D366' }}>
                    <Share2 className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Author */}
              <div className={cn('card-premium p-5 text-center', isDark && 'border-white/5')}>
                <img src={post.authorImage} alt={post.author} className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2" style={{ borderColor: '#C9A84C' }} />
                <h3 className={cn('font-bold text-sm', isDark ? 'text-white' : 'text-gray-900')}>{post.author}</h3>
                <p className={cn('text-xs mt-1', isDark ? 'text-gray-400' : 'text-gray-500')}>
                  {language === 'en' ? 'Construction Expert, JK Builders' : 'கட்டுமான நிபுணர், ஜேகே பில்டர்ஸ்'}
                </p>
              </div>

              {/* CTA */}
              <div className={cn('card-premium p-5', isDark && 'border-white/5 border-amber-400/20')}>
                <h3 className={cn('font-bold text-sm mb-2', isDark ? 'text-white' : 'text-gray-900')}>
                  {language === 'en' ? 'Ready to Build?' : 'கட்டத் தயாரா?'}
                </h3>
                <p className={cn('text-xs mb-4', isDark ? 'text-gray-400' : 'text-gray-500')}>
                  {language === 'en' ? 'Get a free consultation from our experts.' : 'எங்கள் நிபுணர்களிடம் இலவச ஆலோசனை பெறுங்கள்.'}
                </p>
                <Link to="/book-consultation" className="btn-gold flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold">
                  {language === 'en' ? 'Free Consultation' : 'இலவச ஆலோசனை'}
                </Link>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className={cn('font-bold text-2xl mb-6', isDark ? 'text-white' : 'text-gray-900')}>
                {language === 'en' ? 'Related Articles' : 'தொடர்புடைய கட்டுரைகள்'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((p) => {
                  const displayRelTitle = language === 'ta' && p.titleTamil ? p.titleTamil : p.title;

                  return (
                    <Link key={p.id} to={`/blog/${p.slug}`}>
                      <motion.div whileHover={{ y: -4 }} className={cn('card-premium overflow-hidden group', isDark && 'border-white/5')}>
                        <div className="overflow-hidden aspect-video">
                          <img src={p.image} alt={displayRelTitle} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        </div>
                        <div className="p-4">
                          <span className="text-xs" style={{ color: '#C9A84C' }}>{p.readTime}</span>
                          <h4 className={cn('font-bold text-sm mt-1 line-clamp-2', isDark ? 'text-white' : 'text-gray-900')}>{displayRelTitle}</h4>
                        </div>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogDetailPage;
