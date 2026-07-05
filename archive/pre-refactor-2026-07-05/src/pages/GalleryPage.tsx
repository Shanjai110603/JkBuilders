import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { PROJECTS } from '@/data/projects';
import { useLanguage } from '@/contexts/LanguageContext';

const TYPES = ['All', 'Residential', 'Commercial', 'Villa', 'Renovation'];

const TYPE_TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    All: 'All',
    Residential: 'Residential',
    Commercial: 'Commercial',
    Villa: 'Villa',
    Renovation: 'Renovation'
  },
  ta: {
    All: 'அனைத்தும்',
    Residential: 'குடியிருப்பு',
    Commercial: 'வணிகம்',
    Villa: 'வில்லா',
    Renovation: 'புதுப்பித்தல்'
  }
};

const GalleryPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const GALLERY_IMAGES = PROJECTS.flatMap((p) => {
    const displayProjectTitle = language === 'ta' && p.titleTamil ? p.titleTamil : p.title;
    return (p.images.length > 0 ? p.images : [p.heroImage]).slice(0, 2).map((img) => ({
      id: `${p.id}_${img}`,
      src: img,
      alt: displayProjectTitle,
      project: displayProjectTitle,
      type: p.type,
    }));
  });

  const filtered = filter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((g) => g.type === filter);

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Gallery | JK Builders – Project Photos' : 'புகைப்பட கேலரி | ஜேகே பில்டர்ஸ்'}</title>
        <meta name="description" content={language === 'en' ? 'Browse the photo gallery of JK Builders — residential homes, villas, commercial buildings, and interior projects across Tamil Nadu.' : 'ஜேகே பில்டர்ஸின் புகைப்படத் தொகுப்பை உலாவவும்.'} />
      </Helmet>

      {/* Hero */}
      <div className="relative" style={{ background: 'linear-gradient(135deg, #0A1628, #162d5e)' }}>
        <div className="container-custom text-center relative z-10" style={{ paddingTop: '9rem', paddingBottom: '5rem' }}>
          <motion.span className="section-label" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {language === 'en' ? 'Visual Portfolio' : 'காட்சி போர்ட்ஃபோலியோ'}
          </motion.span>
          <motion.h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {language === 'en' ? 'Our Work in Pictures' : 'புகைப்படங்களில் எங்கள் பணிகள்'}
          </motion.h1>
          <motion.p className="text-white/70 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {language === 'en' ? 'A visual showcase of 250+ projects across Tamil Nadu' : 'தமிழ்நாடு முழுவதும் 250+ திட்டங்களின் காட்சிப் பெட்டி'}
          </motion.p>
        </div>
      </div>

      <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom">
          {/* Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {TYPES.map((t) => (
              <button key={t} onClick={() => setFilter(t)}
                className={cn('px-4 py-2 rounded-xl text-xs font-semibold border transition-all',
                  filter === t ? 'text-white border-transparent' : isDark ? 'border-white/10 text-gray-400' : 'border-gray-200 text-gray-500')}
                style={filter === t ? { background: 'linear-gradient(135deg, #C9A84C, #9A7820)' } : {}}>
                {TYPE_TRANSLATIONS[language][t] || t}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="break-inside-avoid cursor-pointer group"
                  onClick={() => setLightbox(img.src)}>
                  <div className="relative rounded-xl overflow-hidden">
                    <img src={img.src} alt={img.alt} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity p-3">
                        <div className="text-white font-semibold text-xs">{img.project}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}>
            <button className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors" onClick={() => setLightbox(null)}>
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightbox}
              alt="Gallery"
              className="max-w-full max-h-[90vh] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GalleryPage;
