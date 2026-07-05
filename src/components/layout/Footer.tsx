import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, ArrowUp, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/constants/site';
import { WHATSAPP_URL, scrollToTop } from '@/utils';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

const Footer: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <footer className={cn('relative overflow-hidden', isDark ? 'bg-[#020817]' : 'bg-[#0A1628]')}>
      {/* Top gold line */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }} />

      {/* Main footer content */}
      <div className="container-custom pt-16 pb-14 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* ── Company Info ── */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3.5 mb-8">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl text-white shadow-lg"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}
              >
                JK
              </div>
              <div>
                <div className="font-bold text-white text-lg leading-tight">JK Builders</div>
                <div className="text-xs font-medium tracking-wide" style={{ color: '#C9A84C' }}>
                  & Vasthu Consultant
                </div>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Building dream homes across Tamil Nadu with quality materials, experienced engineers,
              and a commitment to on-time delivery since 2004.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="flex items-center gap-3.5 text-sm text-gray-400 hover:text-amber-400 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-white/5 group-hover:bg-amber-500/10 transition-colors">
                  <Phone className="w-4 h-4 text-amber-400" />
                </div>
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-3.5 text-sm text-gray-400 hover:text-amber-400 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-white/5 group-hover:bg-amber-500/10 transition-colors">
                  <Mail className="w-4 h-4 text-amber-400" />
                </div>
                <span className="break-all">{SITE_CONFIG.email}</span>
              </a>
              <div className="flex items-start gap-3.5 text-sm text-gray-400">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-white/5 mt-0.5">
                  <MapPin className="w-4 h-4 text-amber-400" />
                </div>
                {SITE_CONFIG.address}
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-8">
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 hover:bg-amber-500/20 text-gray-400 hover:text-amber-400 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a
                href={SITE_CONFIG.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 hover:bg-amber-500/20 text-gray-400 hover:text-amber-400 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a
                href={WHATSAPP_URL()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 hover:bg-green-500/20 text-gray-400 hover:text-green-400 transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-white mb-8 flex items-center gap-2.5 text-sm tracking-wide uppercase">
              <span className="w-1 h-4 rounded-full" style={{ background: '#C9A84C' }} />
              Quick Links
            </h4>
            <ul className="space-y-4">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Our Projects', href: '/projects' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Testimonials', href: '/testimonials' },
                { label: 'Blog', href: '/blog' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-amber-400 transition-all hover:pl-2 duration-200 flex items-center gap-2 group"
                  >
                    <span className="text-amber-600 text-xs transition-transform group-hover:translate-x-0.5">→</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Services ── */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-white mb-8 flex items-center gap-2.5 text-sm tracking-wide uppercase">
              <span className="w-1 h-4 rounded-full" style={{ background: '#C9A84C' }} />
              Our Services
            </h4>
            <ul className="space-y-4">
              {[
                { label: 'Residential Construction', href: '/services/residential-construction' },
                { label: 'Commercial Construction', href: '/services/commercial-construction' },
                { label: 'Turnkey Projects', href: '/services/turnkey-construction' },
                { label: 'Villa Construction', href: '/services/villa-construction' },
                { label: 'Interior Design', href: '/services/interior-design' },
                { label: 'Architectural Planning', href: '/services/architectural-planning' },
                { label: 'Vasthu Consultation', href: '/services/vasthu-consultation' },
                { label: 'Building Approval', href: '/services/building-approval' },
              ].map((s) => (
                <li key={s.href}>
                  <Link
                    to={s.href}
                    className="text-sm text-gray-400 hover:text-amber-400 transition-all hover:pl-2 duration-200 flex items-center gap-2 group"
                  >
                    <span className="text-amber-600 text-xs transition-transform group-hover:translate-x-0.5">→</span>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Working Hours & CTA ── */}
          <div className="lg:col-span-3">
            <h4 className="font-semibold text-white mb-8 flex items-center gap-2.5 text-sm tracking-wide uppercase">
              <span className="w-1 h-4 rounded-full" style={{ background: '#C9A84C' }} />
              Working Hours
            </h4>
            <div className="space-y-4 mb-8">
              {SITE_CONFIG.businessHours.map((h, i) => (
                <div key={i} className="flex flex-col text-sm border-b border-white/5 pb-2 last:border-0 last:pb-0">
                  <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-0.5">{h.day}</span>
                  <span className="text-amber-400 font-bold">{h.time}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <Link
                to="/book-consultation"
                className="btn-gold flex items-center justify-center w-full rounded-xl text-sm"
              >
                Get Free Quote
              </Link>
              <Link
                to="/book-site-visit"
                className="flex items-center justify-center w-full py-3 rounded-xl text-sm font-semibold border border-white/20 text-white hover:border-amber-400 hover:text-amber-400 transition-all min-h-[48px]"
              >
                Book Site Visit
              </Link>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="text-xs text-gray-500 mb-3 leading-relaxed">
                Subscribe for construction tips & updates
              </p>
              <div className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full pl-4 pr-12 py-2.5 rounded-xl text-sm bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400/50 transition-colors"
                />
                <button
                  className="absolute right-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
                  style={{ background: '#C9A84C' }}
                >
                  Go
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} JK Builders & Vasthu Consultant. All rights reserved. | Udumalpet, Tamil Nadu
          </p>
          <div className="flex items-center gap-8">
            <Link to="/faq" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/faq" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
              Terms of Service
            </Link>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all hover:-translate-y-1"
              style={{ background: 'rgba(201,168,76,0.15)' }}
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
