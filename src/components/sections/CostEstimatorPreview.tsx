import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn, formatCurrency } from '@/utils';

const CONSTRUCTION_TYPES = ['Independent House', 'Villa', 'Duplex', 'Apartment', 'Commercial'];
const QUALITY_GRADES = ['Economy', 'Standard', 'Premium', 'Luxury'];

const BASE_RATES: Record<string, number> = {
  Economy: 1600,
  Standard: 2000,
  Premium: 2600,
  Luxury: 3500,
};

const TYPE_MULTIPLIERS: Record<string, number> = {
  'Independent House': 1.0,
  Villa: 1.15,
  Duplex: 1.05,
  Apartment: 0.95,
  Commercial: 1.1,
};

const DURATIONS: Record<string, Record<string, string>> = {
  Economy: { sm: '6–8 months', md: '8–12 months', lg: '12–18 months' },
  Standard: { sm: '7–10 months', md: '10–14 months', lg: '14–20 months' },
  Premium: { sm: '8–12 months', md: '12–16 months', lg: '16–22 months' },
  Luxury: { sm: '10–14 months', md: '14–20 months', lg: '20–30 months' },
};

const CostEstimatorPreview: React.FC = () => {
  const { isDark } = useTheme();
  const { language, t } = useLanguage();
  const [area, setArea] = useState(1500);
  const [type, setType] = useState('Independent House');
  const [quality, setQuality] = useState('Standard');
  const [calculated, setCalculated] = useState(false);

  const baseRate = BASE_RATES[quality];
  const multiplier = TYPE_MULTIPLIERS[type];
  const minCost = Math.round(area * baseRate * multiplier * 0.9);
  const maxCost = Math.round(area * baseRate * multiplier * 1.1);
  const duration = area < 1500 ? DURATIONS[quality].sm : area < 3000 ? DURATIONS[quality].md : DURATIONS[quality].lg;

  // Translate construction types
  const getTranslatedType = (tStr: string): string => {
    if (language === 'en') return tStr;
    if (tStr === 'Independent House') return 'தனி வீடு';
    if (tStr === 'Villa') return 'வில்லா இல்லம்';
    if (tStr === 'Duplex') return 'டூப்ளக்ஸ் வீடு';
    if (tStr === 'Apartment') return 'அடுக்குமாடி குடியிருப்பு';
    if (tStr === 'Commercial') return 'வணிக வளாகம்';
    return tStr;
  };

  // Translate quality grades
  const getTranslatedGrade = (gStr: string): string => {
    if (language === 'en') return gStr;
    if (gStr === 'Economy') return 'சாதாரணத் தரம்';
    if (gStr === 'Standard') return 'இடைநிலைத் தரம்';
    if (gStr === 'Premium') return 'உயர்தரம்';
    if (gStr === 'Luxury') return 'சொகுசுத் தரம்';
    return gStr;
  };

  return (
    <section className={cn('section-padding', isDark ? 'bg-[#0f1f3d]' : 'bg-[#F8F9FA]')}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Left: Intro */}
          <motion.div
            className="lg:col-span-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}>
            <motion.span variants={fadeUp} className="section-label">{t('calc.label')}</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">
              {t('calc.title')}
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle mb-10">
              {t('calc.subtitle')}
            </motion.p>

            <motion.div variants={fadeUp} className="space-y-5">
              {[
                { icon: '🏗️', text: language === 'en' ? 'Covers structure, MEP, and finishing' : 'கட்டுமானம், மின்சாரம், மற்றும் பூச்சு வேலைகள் அடங்கும்' },
                { icon: '📊', text: language === 'en' ? 'Based on 2025 Udumalpet market rates' : '2025 உடுமலைப்பேட்டை சந்தை விலையின்படி கணக்கிடப்படுகிறது' },
                { icon: '✅', text: language === 'en' ? 'Includes contingency allowance' : 'இதர இதர அவசர செலவுத் தொகையும் சேர்க்கப்பட்டுள்ளது' },
                { icon: '📞', text: language === 'en' ? 'Free detailed estimate available on request' : 'கேட்பின் பேரில் விரிவான மதிப்பீட்டு அறிக்கை இலவசமாக வழங்கப்படும்' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3.5">
                  <span className="text-xl">{item.icon}</span>
                  <span className={cn('text-sm leading-relaxed', isDark ? 'text-gray-300' : 'text-gray-600')}>{item.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10">
              <Link to="/calculator"
                className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold">
                <Calculator className="w-4 h-4" />
                {language === 'en' ? 'Full Calculator (12 Parameters)' : 'விரிவான மதிப்பீட்டாளர் (12 தேவைகள்)'}
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: Calculator */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <div className={cn(
              'rounded-3xl p-5 sm:p-8 md:p-10 border shadow-xl',
              isDark ? 'bg-[#1C2434] border-white/10' : 'bg-white border-gray-100'
            )}>
              <h3 className={cn('font-bold text-lg mb-6', isDark ? 'text-white' : 'text-gray-900')}>
                {t('calc.formTitle')}
              </h3>

              {/* Area Slider */}
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <label className={cn('text-sm font-medium', isDark ? 'text-gray-300' : 'text-gray-600')}>
                    {t('calc.area')}
                  </label>
                  <span className="text-sm font-bold" style={{ color: '#C9A84C' }}>{area.toLocaleString()} sq.ft.</span>
                </div>
                <input
                  type="range"
                  min={500} max={10000} step={100}
                  value={area}
                  onChange={(e) => { setArea(Number(e.target.value)); setCalculated(false); }}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#C9A84C' }}
                />
                <div className={cn('flex justify-between text-xs mt-1', isDark ? 'text-gray-500' : 'text-gray-400')}>
                  <span>500 sq.ft.</span><span>10,000 sq.ft.</span>
                </div>
              </div>

              {/* Construction Type */}
              <div className="mb-6">
                <label className={cn('text-sm font-medium block mb-2', isDark ? 'text-gray-300' : 'text-gray-600')}>
                  {t('calc.type')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CONSTRUCTION_TYPES.map((tStr) => (
                    <button
                      key={tStr}
                      onClick={() => { setType(tStr); setCalculated(false); }}
                      className={cn(
                        'px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-center truncate',
                        type === tStr
                          ? 'text-white border-transparent'
                          : isDark ? 'border-white/10 text-gray-400 hover:border-amber-400/30' : 'border-gray-200 text-gray-500 hover:border-amber-300'
                      )}
                      style={type === tStr ? { background: 'linear-gradient(135deg, #C9A84C, #9A7820)' } : {}}>
                      {getTranslatedType(tStr)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality */}
              <div className="mb-6">
                <label className={cn('text-sm font-medium block mb-2', isDark ? 'text-gray-300' : 'text-gray-600')}>
                  {t('calc.quality')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {QUALITY_GRADES.map((qStr) => (
                    <button
                      key={qStr}
                      onClick={() => { setQuality(qStr); setCalculated(false); }}
                      className={cn(
                        'px-2 py-2.5 rounded-xl text-xs font-semibold border transition-all text-center truncate',
                        quality === qStr
                          ? 'text-white border-transparent'
                          : isDark ? 'border-white/10 text-gray-400' : 'border-gray-200 text-gray-500'
                      )}
                      style={quality === qStr ? { background: 'linear-gradient(135deg, #C9A84C, #9A7820)' } : {}}>
                      {getTranslatedGrade(qStr)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculate Button */}
              <button
                onClick={() => setCalculated(true)}
                className="btn-gold w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                <Calculator className="w-4 h-4" />
                {t('calc.button')}
              </button>

              {/* Result */}
              <AnimatePresence>
                {calculated && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-5 overflow-hidden">
                    <div className={cn(
                      'p-5 rounded-2xl border',
                      isDark ? 'bg-[#0A1628] border-amber-400/20' : 'bg-amber-50 border-amber-200'
                    )}>
                      <div className="text-center mb-4">
                        <div className="text-xs font-semibold mb-1 uppercase tracking-wider" style={{ color: '#C9A84C' }}>
                          {t('calc.resultTitle')}
                        </div>
                        <div className="font-bold text-2xl font-serif" style={{ color: '#C9A84C' }}>
                          {formatCurrency(minCost)} – {formatCurrency(maxCost)}
                        </div>
                        <div className={cn('text-xs mt-1', isDark ? 'text-gray-400' : 'text-gray-500')}>
                          {t('calc.basedOn', { quality: getTranslatedGrade(quality), type: getTranslatedType(type) })}
                        </div>
                      </div>
                      <div className={cn('grid grid-cols-3 gap-2 text-center text-sm border-t pt-3', isDark ? 'border-white/10' : 'border-amber-200')}>
                        <div className="flex flex-col items-center justify-center">
                          <div className={cn('text-xs mb-0.5', isDark ? 'text-gray-500' : 'text-gray-400')}>{t('calc.timeline')}</div>
                          <div className={cn('font-semibold text-xs leading-tight', isDark ? 'text-gray-200' : 'text-gray-700')}>
                            {language === 'en' ? duration : duration.replace('months', 'மாதங்கள்')}
                          </div>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                          <div className={cn('text-xs mb-0.5', isDark ? 'text-gray-500' : 'text-gray-400')}>{t('calc.perSqft')}</div>
                          <div className={cn('font-semibold text-xs leading-tight', isDark ? 'text-gray-200' : 'text-gray-700')}>
                            {formatCurrency(Math.round(baseRate * multiplier))}
                          </div>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                          <div className={cn('text-xs mb-0.5', isDark ? 'text-gray-500' : 'text-gray-400')}>{language === 'en' ? 'Area' : 'பரப்பளவு'}</div>
                          <div className={cn('font-semibold text-xs leading-tight', isDark ? 'text-gray-200' : 'text-gray-700')}>
                            {area.toLocaleString()} sq.ft.
                          </div>
                        </div>
                      </div>
                      <Link to="/book-consultation"
                        className="btn-gold w-full mt-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5">
                        {t('calc.detailedQuote')} <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className={cn('text-xs text-center mt-4', isDark ? 'text-gray-500' : 'text-gray-400')}>
                {language === 'en' 
                  ? '* Estimate is indicative. Final cost depends on site conditions, design complexity, and material selection.'
                  : '* மதிப்பீடு ஒரு தோராயமான அளவே. இறுதிச் செலவு தள நிலைமைகள் மற்றும் வரைபடத்தின் அடிப்படையில் மாறுபடலாம்.'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CostEstimatorPreview;
