import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, CheckCircle, Star } from 'lucide-react';
import { STATS } from '@/constants/site';
import { useInView, useCountUp } from '@/hooks';
import { useLanguage } from '@/contexts/LanguageContext';
import { staggerContainer, fadeUp, heroEntrance, staggerFast } from '@/animations/variants';

// Animated stat counter
const StatItem: React.FC<{ value: number; suffix: string; label: string }> = ({
  value, suffix, label
}) => {
  const { ref, inView } = useInView(0.5);
  const count = useCountUp(value, 1800, inView);
  return (
    <motion.div ref={ref} variants={fadeUp} className="text-center px-6">
      <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-serif leading-none mb-3">
        {count}{suffix}
      </div>
      <div className="text-sm text-white/55 font-medium tracking-wide">{label}</div>
    </motion.div>
  );
};

const HeroSection: React.FC = () => {
  const { language, t } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const getStatLabel = (label: string): string => {
    if (label === 'Projects Delivered') return t('stat.projects');
    if (label === 'Years Experience') return t('stat.experience');
    if (label === 'Expert Engineers') return t('stat.engineers');
    if (label === 'Cities Covered') return t('stat.cities');
    return label;
  };

  return (
    <section ref={heroRef} className="relative h-screen min-h-[720px] flex items-center justify-center overflow-hidden">
      {/* Background with Parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=90"
          alt="Luxury home exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.68) 50%, rgba(10,22,40,0.82) 100%)'
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-56"
          style={{ background: 'linear-gradient(to top, rgba(10,22,40,1), transparent)' }} />
      </motion.div>

      {/* Floating card — top right */}
      <motion.div
        className="absolute top-32 right-8 md:right-16 lg:right-24 hidden md:block z-10"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.7 }}
      >
        <div className="glass-card px-5 py-4 text-white">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(201,168,76,0.2)' }}>
              <Star className="w-5 h-5 text-amber-400 fill-current" />
            </div>
            <div>
              <div className="text-sm font-bold mb-0.5">250+ Projects</div>
              <div className="text-xs text-white/55">
                {language === 'en' ? 'Delivered on time' : 'சரியான நேரத்தில்'}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating card — bottom left */}
      <motion.div
        className="absolute bottom-36 left-6 md:left-16 lg:left-24 hidden md:block z-10"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.7 }}
      >
        <div className="glass-card px-5 py-4 text-white">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(201,168,76,0.2)' }}>
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-bold mb-0.5">500+ Happy Families</div>
              <div className="text-xs text-white/55">
                {language === 'en' ? 'Across Tamil Nadu' : 'தமிழ்நாடு முழுவதும்'}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 container-custom text-center"
        style={{ opacity }}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={fadeUp} className="flex justify-center mb-8">
          <div className="badge-gold">
            {t('hero.badge')}
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={heroEntrance}
          className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8 leading-tight"
        >
          {t('hero.title1')}
          <br />
          <span className="text-gradient">{t('hero.title2')}</span>
          <br />
          {t('hero.title3')}
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={fadeUp}
          className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          {t('hero.subtitle')}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Link
            to="/book-consultation"
            className="btn-gold flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl w-full sm:w-auto justify-center"
          >
            {t('hero.cta.consultation')}
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/projects"
            className="flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl border border-white/30 text-white hover:border-amber-400 hover:text-amber-400 transition-all w-full sm:w-auto justify-center min-h-[48px]"
          >
            <Play className="w-4 h-4" />
            {t('hero.cta.projects')}
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={staggerFast}
          className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-0 max-w-3xl mx-auto border-t border-white/10 pt-12"
        >
          {STATS.map((stat, i) => (
            <StatItem key={i} value={stat.value} suffix={stat.suffix} label={getStatLabel(stat.label)} />
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-xs text-white/40 tracking-widest uppercase">
          {language === 'en' ? 'Scroll' : 'கீழே செல்லவும்'}
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-amber-400 to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
