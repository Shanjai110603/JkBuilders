import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Sun, Moon, ChevronDown, MessageCircle } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollY } from '@/hooks';
import { SITE_CONFIG, NAV_ITEMS } from '@/constants/site';
import { cn, WHATSAPP_URL } from '@/utils';

const getTranslationKey = (label: string): string => {
  if (label === 'Home') return 'nav.home';
  if (label === 'About Us') return 'nav.about';
  if (label === 'Services') return 'nav.services';
  if (label === 'Projects') return 'nav.projects';
  if (label === 'Gallery') return 'nav.gallery';
  if (label === 'Testimonials') return 'nav.testimonials';
  if (label === 'Build Process') return 'nav.process';
  if (label === 'Cost Calculator') return 'nav.calculator';
  if (label === 'Contact') return 'nav.contact';
  return label;
};

const Navbar: React.FC = () => {
  const { toggleTheme, isDark } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const scrollY = useScrollY();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const isScrolled = scrollY > 60;

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60] h-0.5 origin-left"
        style={{ background: 'linear-gradient(90deg, #C9A84C, #E8C97A)' }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
      />

      <motion.nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'shadow-lg border-b border-white/10'
            : 'bg-transparent'
        )}
        style={{
          backgroundColor: isScrolled
            ? isDark ? 'rgba(10,22,40,0.97)' : 'rgba(255,255,255,0.97)'
            : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container-custom">
          {/* Navbar row — taller on desktop */}
          <div className="flex items-center justify-between h-20 md:h-24">

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-3.5 group shrink-0">
              <div className="relative">
                <div
                  className="w-11 h-11 md:w-13 md:h-13 rounded-2xl flex items-center justify-center font-bold text-lg md:text-xl text-white shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}
                >
                  JK
                </div>
                <div
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                  style={{ background: '#C9A84C', borderColor: isDark ? '#0A1628' : '#ffffff' }}
                />
              </div>
              <div className="hidden sm:block">
                <div className={cn(
                  'font-bold text-base md:text-lg leading-tight transition-colors',
                  isScrolled || !location.pathname.startsWith('/#')
                    ? isDark ? 'text-white' : 'text-gray-900'
                    : 'text-white'
                )}>
                  JK Builders
                </div>
                <div className="text-xs font-medium tracking-wide" style={{ color: '#C9A84C' }}>
                  {language === 'en' ? '& Vasthu Consultant' : '& வாஸ்து ஆலோசகர்'}
                </div>
              </div>
            </Link>

            {/* ── Desktop Nav Links ── */}
            <div className="hidden lg:flex items-center h-20 gap-1.5 xl:gap-3">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative group h-20 flex items-center"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {item.children ? (
                    <button className={cn(
                      'nav-link flex items-center gap-1.5 px-2.5 xl:px-4 py-3 text-sm font-medium rounded-xl transition-colors',
                      isScrolled
                        ? isDark ? 'text-gray-200 hover:text-white hover:bg-white/5' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    )}>
                      {t(getTranslationKey(item.label))}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                    </button>
                  ) : (
                    <NavLink
                      to={item.href}
                      className={({ isActive }) => cn(
                        'nav-link block px-2.5 xl:px-4 py-3 text-sm font-medium rounded-xl transition-colors',
                        isScrolled
                          ? isDark ? 'text-gray-200 hover:text-white hover:bg-white/5' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100/80'
                          : 'text-white/90 hover:text-white hover:bg-white/10',
                        isActive && 'text-amber-400 after:w-full'
                      )}
                    >
                      {t(getTranslationKey(item.label))}
                    </NavLink>
                  )}

                  {/* Dropdown */}
                  {item.children && (
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className={cn(
                            'absolute top-full left-1/2 -translate-x-1/2 mt-2 rounded-2xl shadow-2xl border overflow-hidden z-50',
                            isDark ? 'bg-[#1C2434] border-white/10' : 'bg-white border-gray-100',
                            item.children.length > 6 ? 'w-[480px]' : 'w-68'
                          )}
                        >
                          <div className={cn('p-3', item.children.length > 6 ? 'grid grid-cols-2 gap-1' : 'flex flex-col gap-0.5')}>
                            {item.children.map((child) => (
                              <NavLink
                                key={child.href}
                                to={child.href}
                                className={cn(
                                  'block px-4 py-2.5 text-sm rounded-xl transition-colors',
                                  isDark
                                    ? 'text-gray-300 hover:bg-white/5 hover:text-white'
                                    : 'text-gray-700 hover:bg-amber-50 hover:text-amber-700'
                                )}
                              >
                                {t(getTranslationKey(child.label))}
                              </NavLink>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* ── Desktop Actions ── */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-4">
              {/* Language Switcher */}
              <button
                onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
                className={cn(
                  'px-2.5 xl:px-3.5 py-2 rounded-xl text-xs font-bold transition-all border shrink-0',
                  isScrolled
                    ? isDark
                      ? 'border-white/10 text-amber-400 hover:bg-white/5'
                      : 'border-gray-200 text-amber-600 hover:bg-gray-100'
                    : 'border-white/20 text-amber-400 hover:bg-white/10'
                )}
              >
                {language === 'en' ? 'தமிழ்' : 'English'}
              </button>

              <button
                onClick={toggleTheme}
                className={cn(
                  'p-2.5 rounded-xl transition-colors',
                  isDark
                    ? 'text-gray-300 hover:text-white hover:bg-white/10'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                )}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className={cn(
                  'flex items-center gap-1.5 px-3 xl:px-4 py-2.5 text-sm font-semibold rounded-xl border transition-all',
                  isDark
                    ? 'border-white/20 text-white hover:border-amber-400 hover:text-amber-400'
                    : isScrolled
                      ? 'border-gray-300 text-gray-700 hover:border-amber-500 hover:text-amber-600'
                      : 'border-white/40 text-white hover:border-amber-400 hover:text-amber-400'
                )}
              >
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline">{t('nav.callNow')}</span>
              </a>

              <Link
                to="/book-consultation"
                className="btn-gold text-sm"
              >
                {t('nav.freeQuote')}
              </Link>
            </div>

            {/* ── Mobile Controls ── */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all border shrink-0',
                  isScrolled
                    ? isDark ? 'border-white/10 text-amber-400' : 'border-gray-200 text-amber-600'
                    : 'border-white/20 text-amber-400'
                )}
              >
                {language === 'en' ? 'தமிழ்' : 'EN'}
              </button>

              <button
                onClick={toggleTheme}
                className={cn(
                  'p-2.5 rounded-xl transition-colors',
                  isDark ? 'text-gray-300 hover:text-white' : isScrolled ? 'text-gray-600' : 'text-white'
                )}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setMobileOpen(true)}
                className={cn(
                  'p-2.5 rounded-xl',
                  isDark ? 'text-white' : isScrolled ? 'text-gray-800' : 'text-white'
                )}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'fixed top-0 right-0 bottom-0 z-[80] w-84 max-w-full shadow-2xl overflow-y-auto',
                isDark ? 'bg-[#0A1628]' : 'bg-white'
              )}
            >
              {/* Drawer Header */}
              <div
                className="flex items-center justify-between px-6 py-5 border-b"
                style={{ borderColor: isDark ? '#1C2434' : '#f3f4f6' }}
              >
                <Link
                  to="/"
                  className="flex items-center gap-3"
                  onClick={() => setMobileOpen(false)}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}
                  >
                    JK
                  </div>
                  <div>
                    <div className={cn('font-bold text-sm', isDark ? 'text-white' : 'text-gray-900')}>
                      JK Builders
                    </div>
                    <div className="text-xs" style={{ color: '#C9A84C' }}>
                      {language === 'en' ? '& Vasthu Consultant' : '& வாஸ்து ஆலோசகர்'}
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className={cn('p-2.5 rounded-xl', isDark ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100')}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav Links */}
              <div className="px-4 py-6 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <div key={item.label}>
                    {item.children ? (
                      <div>
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                          className={cn(
                            'w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-colors',
                            isDark ? 'text-gray-200 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-50'
                          )}
                        >
                          {t(getTranslationKey(item.label))}
                          <ChevronDown className={cn('w-4 h-4 transition-transform', activeDropdown === item.label && 'rotate-180')} />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-4"
                            >
                              {item.children.map((child) => (
                                <NavLink
                                  key={child.href}
                                  to={child.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={cn(
                                    'block px-4 py-3 text-sm rounded-xl transition-colors',
                                    isDark ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-amber-700 hover:bg-amber-50'
                                  )}
                                >
                                  {t(getTranslationKey(child.label))}
                                </NavLink>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <NavLink
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) => cn(
                          'block px-4 py-3.5 rounded-xl text-sm font-medium transition-colors',
                          isDark ? 'text-gray-200 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-50',
                          isActive && 'text-amber-500 bg-amber-50/50'
                        )}
                      >
                        {t(getTranslationKey(item.label))}
                      </NavLink>
                    )}
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div
                className="px-6 pb-6 space-y-3 border-t pt-6"
                style={{ borderColor: isDark ? '#1C2434' : '#f3f4f6' }}
              >
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className={cn(
                    'flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-semibold border transition-colors',
                    isDark ? 'border-white/20 text-white' : 'border-gray-300 text-gray-700'
                  )}
                >
                  <Phone className="w-4 h-4" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={WHATSAPP_URL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-semibold text-white"
                  style={{ background: '#25D366' }}
                >
                  <MessageCircle className="w-4 h-4" />
                  {t('cta.whatsapp')}
                </a>
                <Link
                  to="/book-consultation"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold flex items-center justify-center w-full py-3.5 rounded-xl text-sm"
                >
                  {t('hero.cta.consultation')}
                </Link>
              </div>

              {/* Social */}
              <div className="px-6 pb-8 flex items-center gap-6">
                <a
                  href={SITE_CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-amber-500 transition-colors"
                >
                  Instagram
                </a>
                <span className="text-gray-300">·</span>
                <a
                  href={SITE_CONFIG.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-amber-500 transition-colors"
                >
                  Facebook
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
