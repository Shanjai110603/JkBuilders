import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, ArrowUp, X, Instagram, Facebook } from 'lucide-react';
import { useScrollY } from '@/hooks';
import { SITE_CONFIG, } from '@/constants/site';
import { WHATSAPP_URL, scrollToTop } from '@/utils';

const FloatingButtons: React.FC = () => {
  const scrollY = useScrollY();
  const showBackTop = scrollY > 400;
  const [socialOpen, setSocialOpen] = useState(false);

  return (
    <>
      {/* WhatsApp - always visible */}
      <motion.a
        href={WHATSAPP_URL()}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.4, type: 'spring' }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl text-white"
        style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
        aria-label="Chat on WhatsApp">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <MessageCircle className="w-6 h-6" />
        </motion.div>
        {/* Ripple */}
        <motion.span
          className="absolute inset-0 rounded-2xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{ background: '#25D366', zIndex: -1 }}
        />
      </motion.a>

      {/* Call Button - mobile only */}
      <motion.a
        href={`tel:${SITE_CONFIG.phone}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.4, type: 'spring' }}
        className="fixed bottom-6 left-6 z-40 md:hidden w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl text-white"
        style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}
        aria-label="Call Now">
        <Phone className="w-6 h-6" />
      </motion.a>

      {/* Social floating menu - desktop */}
      <div className="fixed bottom-24 right-6 z-40 hidden md:flex flex-col items-end gap-3">
        <AnimatePresence>
          {socialOpen && (
            <>
              <motion.a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                transition={{ delay: 0.05 }}
                className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg text-white"
                style={{ background: 'linear-gradient(135deg, #E1306C, #833AB4)' }}
                aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href={SITE_CONFIG.facebook}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg text-white"
                style={{ background: '#1877F2' }}
                aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                href={`tel:${SITE_CONFIG.phone}`}
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg text-white"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}
                aria-label="Call">
                <Phone className="w-5 h-5" />
              </motion.a>
            </>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => setSocialOpen((o) => !o)}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="w-11 h-11 rounded-xl flex items-center justify-center shadow-lg bg-[#0A1628] text-white border border-white/10"
          aria-label="Social links">
          {socialOpen ? <X className="w-5 h-5" /> : <span className="text-amber-400 text-lg">⊕</span>}
        </motion.button>
      </div>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 z-40 md:hidden w-11 h-11 rounded-xl flex items-center justify-center shadow-lg text-white"
            style={{ background: 'rgba(10,22,40,0.9)', border: '1px solid rgba(201,168,76,0.3)' }}
            aria-label="Back to top">
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sticky mobile bottom CTA bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden pointer-events-none">
        <div className="h-24" /> {/* Spacer to not block bottom area */}
      </div>
    </>
  );
};

export default FloatingButtons;
