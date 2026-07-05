import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Home, Phone } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';
import { useLanguage } from '@/contexts/LanguageContext';

const NotFoundPage: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? '404 - Page Not Found | JK Builders' : '404 - பக்கம் கண்டறியப்படவில்லை | ஜேகே பில்டர்ஸ்'}</title>
      </Helmet>
      <div className={cn('min-h-screen flex items-center justify-center', isDark ? 'bg-[#0A1628]' : 'bg-[#F8F9FA]')}>
        <div className="container-custom text-center py-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {/* Animated building illustration */}
            <div className="relative w-48 h-48 mx-auto mb-8">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="text-9xl">
                🏗️
              </motion.div>
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-0 right-0 text-4xl">
                🔨
              </motion.div>
            </div>

            <h1 className="font-serif text-7xl md:text-9xl font-bold mb-4" style={{ color: '#C9A84C', opacity: 0.3 }}>404</h1>
            <h2 className={cn('font-serif text-2xl md:text-3xl font-bold mb-3', isDark ? 'text-white' : 'text-gray-900')}>
              {language === 'en' ? 'This Page is Under Construction' : 'இப்பக்கம் கட்டுமானத்தில் உள்ளது'}
            </h2>
            <p className={cn('text-base mb-10 max-w-md mx-auto', isDark ? 'text-gray-400' : 'text-gray-500')}>
              {language === 'en'
                ? "Even the best builders sometimes hit a wall. The page you're looking for doesn't exist or may have been moved."
                : 'சிறந்த பில்டர்கள் கூட சில சமயங்களில் சுவரைத் தொடுவார்கள். நீங்கள் தேடும் பக்கம் இல்லை அல்லது அது மாற்றப்பட்டிருக்கலாம்.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/" className="btn-gold flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold">
                <Home className="w-4 h-4" /> {language === 'en' ? 'Back to Home' : 'முகப்பு பக்கத்திற்கு'}
              </Link>
              <Link to="/contact" className={cn('flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border transition-all', isDark ? 'border-white/20 text-white' : 'border-gray-300 text-gray-700')}>
                <Phone className="w-4 h-4" /> {language === 'en' ? 'Contact Us' : 'தொடர்பு கொள்ள'}
              </Link>
            </div>

            {/* Animated background shapes */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full opacity-5"
                  style={{
                    background: '#C9A84C',
                    width: Math.random() * 200 + 100,
                    height: Math.random() * 200 + 100,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
                  transition={{ duration: Math.random() * 3 + 3, repeat: Infinity, delay: i * 0.5 }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
