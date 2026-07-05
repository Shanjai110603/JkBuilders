import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Filter, MapPin, Maximize2, Calendar, ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { useLanguage } from '@/contexts/LanguageContext';

const FILTERS = ['All', 'Residential', 'Commercial', 'Villa', 'Modern', 'Luxury', 'Traditional', 'Ongoing', 'Completed'];

const FILTER_TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    All: 'All',
    Residential: 'Residential',
    Commercial: 'Commercial',
    Villa: 'Villa',
    Modern: 'Modern',
    Luxury: 'Luxury',
    Traditional: 'Traditional',
    Ongoing: 'Ongoing',
    Completed: 'Completed'
  },
  ta: {
    All: 'அனைத்தும்',
    Residential: 'குடியிருப்பு',
    Commercial: 'வணிகம்',
    Villa: 'வில்லா',
    Modern: 'நவீனம்',
    Luxury: 'சொகுசு',
    Traditional: 'பாரம்பரியம்',
    Ongoing: 'நடைபெறுபவை',
    Completed: 'நிறைவுற்றவை'
  }
};

const ProjectsPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = PROJECTS.filter((p) => {
    const matchesFilter =
      activeFilter === 'All' ||
      p.type === activeFilter ||
      p.style === activeFilter ||
      p.status === activeFilter;
    const matchesSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.type.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Projects Portfolio | JK Builders & Vasthu Consultant' : 'திட்டங்கள் போர்ட்ஃபோலியோ | ஜேகே பில்டர்ஸ் & வாஸ்து ஆலோசகர்'}</title>
        <meta name="description" content={language === 'en' ? 'Browse 250+ residential, commercial, and villa construction projects by JK Builders across Tamil Nadu. Filter by type, style, and status.' : 'தமிழ்நாடு முழுவதும் ஜேகே பில்டர்ஸ் கட்டிய 250+ குடியிருப்பு, வணிக மற்றும் வில்லா கட்டுமான திட்டங்களை உலாவவும்.'} />
      </Helmet>

      {/* Hero Banner */}
      <div className="relative overflow-hidden"
        style={{ background: isDark ? 'linear-gradient(135deg, #0A1628, #0f2044)' : 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=80" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 container-custom text-center" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'Our Portfolio' : 'எங்கள் திட்டங்கள்'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? 'Projects That Define Excellence' : 'சிறந்த கட்டுமான திட்டங்கள்'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'From compact homes to grand villas — 250+ completed projects across 6 cities in Tamil Nadu' : 'சிறிய வீடுகள் முதல் ஆடம்பர வில்லாக்கள் வரை — தமிழ்நாட்டின் 6 நகரங்களில் 250+ நிறைவுற்ற திட்டங்கள்'}
          </motion.p>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          {/* Search + Filter bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-10">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder={language === 'en' ? 'Search projects by name or location...' : 'பெயர் அல்லது இருப்பிடம் மூலம் தேடவும்...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={cn(
                  'w-full pl-11 pr-4 py-3 rounded-xl border text-sm transition-colors',
                  isDark ? 'bg-[#1C2434] border-white/10 text-white placeholder-gray-500' : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'
                )}
              />
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={cn(
                    'px-4 py-2 rounded-xl text-xs font-semibold border transition-all',
                    activeFilter === f
                      ? 'text-white border-transparent'
                      : isDark ? 'border-white/10 text-gray-400 hover:border-amber-400/30' : 'border-gray-200 text-gray-500 hover:border-amber-300'
                  )}
                  style={activeFilter === f ? { background: 'linear-gradient(135deg, #C9A84C, #9A7820)' } : {}}>
                  {FILTER_TRANSLATIONS[language][f] || f}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className={cn('text-sm mb-6', isDark ? 'text-gray-400' : 'text-gray-500')}>
            {language === 'en' ? 'Showing ' : 'காண்பிக்கிறது '}<span className="font-semibold" style={{ color: '#C9A84C' }}>{filtered.length}</span>{language === 'en' ? ' projects' : ' திட்டங்கள்'}
          </div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={activeFilter + search}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((project, i) => {
                  const displayTitle = language === 'ta' && project.titleTamil ? project.titleTamil : project.title;
                  const displaySubtitle = language === 'ta' && project.subtitleTamil ? project.subtitleTamil : project.subtitle;
                  const displayLocation = language === 'ta' && project.locationTamil ? project.locationTamil : project.location;

                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}>
                      <Link to={`/projects/${project.slug}`}>
                        <motion.div
                          whileHover={{ y: -6 }}
                          className={cn('group overflow-hidden rounded-2xl border transition-all', isDark ? 'bg-[#1C2434] border-white/5 hover:border-amber-400/30 hover:shadow-xl' : 'bg-white border-gray-100 hover:shadow-xl hover:border-amber-200')}>
                          {/* Image */}
                          <div className="relative overflow-hidden aspect-video">
                            <img
                              src={project.heroImage}
                              alt={displayTitle}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                              loading="lazy"
                            />
                            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.7) 0%, transparent 60%)' }} />

                            <div className={cn('absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full font-semibold',
                              project.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' : 'bg-amber-500/20 text-amber-300 border border-amber-400/30')}>
                              {language === 'en' ? project.status : (project.status === 'Completed' ? 'முடிவடைந்தது' : 'நடைபெறுகிறது')}
                            </div>
                            {project.type === 'Villa' && (
                              <div className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded-full font-semibold text-white" style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                                {language === 'en' ? 'Luxury' : 'ஆடம்பரம்'}
                              </div>
                            )}
                          </div>

                          {/* Content */}
                          <div className="p-5">
                            <div className="flex items-center gap-1 text-xs mb-2" style={{ color: '#C9A84C' }}>
                              <MapPin className="w-3 h-3" />
                              {displayLocation}
                            </div>
                            <h3 className={cn('font-bold text-base mb-1', isDark ? 'text-white' : 'text-gray-900')}>{displayTitle}</h3>
                            <p className={cn('text-xs mb-3 line-clamp-2', isDark ? 'text-gray-400' : 'text-gray-500')}>{displaySubtitle}</p>

                            <div className="flex items-center justify-between text-xs">
                              <div className="flex gap-3">
                                <span className={cn('flex items-center gap-1', isDark ? 'text-gray-400' : 'text-gray-500')}>
                                  <Maximize2 className="w-3 h-3" />{project.builtUpArea}
                                </span>
                                <span className={cn('flex items-center gap-1', isDark ? 'text-gray-400' : 'text-gray-500')}>
                                  <Calendar className="w-3 h-3" />{project.completionDate.split(' ').pop()}
                                </span>
                              </div>
                              <span className="flex items-center gap-1 font-semibold" style={{ color: '#C9A84C' }}>
                                {language === 'en' ? 'View' : 'பார்க்க'} <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className={cn('font-bold text-xl mb-2', isDark ? 'text-white' : 'text-gray-900')}>{language === 'en' ? 'No projects found' : 'திட்டங்கள் எதுவும் இல்லை'}</h3>
                <p className={cn('text-sm mb-6', isDark ? 'text-gray-400' : 'text-gray-500')}>{language === 'en' ? 'Try adjusting your filters or search term' : 'வடிப்பான்கள் அல்லது தேடல் சொல்லை மாற்றியமைக்கவும்'}</p>
                <button onClick={() => { setActiveFilter('All'); setSearch(''); }}
                  className="btn-gold px-6 py-3.5 rounded-xl text-sm font-semibold">
                  {language === 'en' ? 'Reset Filters' : 'வடிப்பான்களை மீட்டமை'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};

export default ProjectsPage;
