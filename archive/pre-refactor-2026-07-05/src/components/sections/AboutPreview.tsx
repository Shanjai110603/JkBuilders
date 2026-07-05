import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Calendar } from 'lucide-react';
import { staggerContainer, fadeUp, fadeRight, fadeLeft } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

const timelineItems = [
  { year: '2004', title: 'Company Founded', desc: 'Started with a small team of 5 passionate engineers in Udumalpet.' },
  { year: '2009', title: '50 Projects Milestone', desc: 'Completed 50 projects — built our regional reputation across Tamil Nadu.' },
  { year: '2015', title: 'Vasthu Division Launch', desc: 'Added certified Vasthu consultation, serving over 100+ clients.' },
  { year: '2024', title: '250+ Projects & Growing', desc: 'Now serving 6 cities with 45+ team members and full services.' },
];

const highlights = [
  '20+ years of construction excellence in Tamil Nadu',
  'In-house civil and structural engineering team',
  'Transparent communication throughout every project',
  'ISO-compliant quality management practices',
  'Vasthu-integrated design available for all projects',
];

const AboutPreview: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-white')}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-20 items-start">

          {/* ── Left: Image ── */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=85"
                alt="JK Builders team at work"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.55), transparent 55%)' }}
              />

              {/* "Since" tag — inside image, top-left — won't bleed over navbar */}
              <div
                className="absolute top-6 left-6 px-4 py-2 rounded-xl text-white text-xs font-bold tracking-widest shadow-lg"
                style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}
              >
                SINCE 2004
              </div>

              {/* Floating stat card — inside image, bottom right */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-6 right-6 px-6 py-5 rounded-2xl shadow-2xl border z-10"
                style={{
                  background: isDark ? 'rgba(10,22,40,0.97)' : 'rgba(255,255,255,0.98)',
                  borderColor: 'rgba(201,168,76,0.3)',
                }}
              >
                <div
                  className="text-3xl font-bold font-serif leading-none mb-1"
                  style={{ color: '#C9A84C' }}
                >
                  20+
                </div>
                <div className={cn('text-xs font-medium', isDark ? 'text-gray-300' : 'text-gray-600')}>
                  Years of Excellence
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ── Right: Content ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="lg:pt-4"
          >
            <motion.span variants={fadeUp} className="section-label" style={{ textAlign: 'left' }}>
              About JK Builders
            </motion.span>

            {/* Heading — controlled size to prevent overflow */}
            <motion.h2
              variants={fadeUp}
              className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-6"
              style={{ color: isDark ? '#ffffff' : '#0A1628' }}
            >
              Two Decades of Building
              <br />
              <span className="text-gradient">Tamil Nadu's Finest Homes</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className={cn('text-base leading-relaxed mb-5', isDark ? 'text-gray-400' : 'text-gray-600')}
            >
              Founded in 2004 in Udumalpet, JK Builders has grown from a small construction firm
              into one of Tamil Nadu's most trusted names in residential and commercial construction.
              Our mission is simple: build homes that families are proud to live in.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className={cn('text-sm leading-relaxed mb-8', isDark ? 'text-gray-400' : 'text-gray-600')}
            >
              Every project reflects our core values — quality without compromise, transparent
              communication, and on-time delivery. From compact 1000 sq.ft. homes to 5-crore
              luxury villas, we bring the same passion and precision to every build.
            </motion.p>

            {/* Highlights Checklist */}
            <motion.ul variants={staggerContainer} className="space-y-3.5 mb-10">
              {highlights.map((item, i) => (
                <motion.li key={i} variants={fadeUp} className="flex items-start gap-3">
                  <CheckCircle
                    className="w-5 h-5 shrink-0 mt-0.5"
                    style={{ color: '#C9A84C' }}
                  />
                  <span className={cn('text-sm leading-relaxed', isDark ? 'text-gray-300' : 'text-gray-600')}>
                    {item}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Mini Timeline */}
            <motion.div variants={fadeUp} className="mb-10">
              <div className={cn('rounded-2xl border p-6', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-gray-50 border-gray-100')}>
                <div className="flex items-center gap-2 mb-5">
                  <Calendar className="w-4 h-4" style={{ color: '#C9A84C' }} />
                  <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#C9A84C' }}>
                    Our Journey
                  </span>
                </div>
                <div className="space-y-4">
                  {timelineItems.map((item, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div
                        className="text-xs font-bold shrink-0 pt-0.5 w-10"
                        style={{ color: '#C9A84C' }}
                      >
                        {item.year}
                      </div>
                      <div className={cn(
                        'flex-1 pb-4 border-b last:border-0 last:pb-0',
                        isDark ? 'border-white/5' : 'border-gray-200'
                      )}>
                        <div className={cn('font-semibold text-sm mb-1', isDark ? 'text-white' : 'text-gray-900')}>
                          {item.title}
                        </div>
                        <div className={cn('text-xs leading-relaxed', isDark ? 'text-gray-400' : 'text-gray-500')}>
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <Link
                to="/about"
                className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold"
              >
                Learn Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
