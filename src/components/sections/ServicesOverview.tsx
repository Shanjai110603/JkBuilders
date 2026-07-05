import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Home, Building2, KeyRound, Castle, PenTool, Layers, Wrench, Sofa, RefreshCw, Compass, FileCheck } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

const iconMap: Record<string, React.ElementType> = {
  Home, Building2, KeyRound, Castle, PenTool, Layers, Wrench, Sofa, RefreshCw, Compass, FileCheck,
};

const ServicesOverview: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <section className={cn('section-padding', isDark ? 'bg-[#0f1f3d]' : 'bg-[#F8F9FA]')}>
      <div className="container-custom">

        {/* Header — fully centered */}
        <motion.div
          className="section-header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span variants={fadeUp} className="section-label">What We Build</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">
            Comprehensive Construction Services
          </motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            From concept to keys, we offer every service needed to build, design, and complete
            your dream space — all under one roof.
          </motion.p>
        </motion.div>

        {/* Services Grid — max 4 cols for readable cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] || Home;
            return (
              <motion.div key={service.id} variants={fadeUp}>
                <Link to={`/services/${service.slug}`}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      'group relative rounded-2xl p-8 h-full border transition-all duration-300',
                      isDark
                        ? 'bg-[#1C2434] border-white/5 hover:border-amber-400/30'
                        : 'bg-white border-gray-100 hover:border-amber-300/50',
                      'hover:shadow-xl'
                    )}
                  >
                    {/* Gold top accent on hover */}
                    <div className="absolute top-0 left-0 right-0 rounded-t-2xl overflow-hidden">
                      <div
                        className="h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left"
                        style={{ background: 'linear-gradient(90deg, #C9A84C, #E8C97A)' }}
                      />
                    </div>

                    {/* Featured badge */}
                    {service.featured && (
                      <div
                        className="absolute top-5 right-5 text-xs px-2.5 py-1 rounded-full font-semibold text-white"
                        style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}
                      >
                        Popular
                      </div>
                    )}

                    {/* Icon */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: 'rgba(201,168,76,0.1)' }}
                    >
                      <Icon className="w-7 h-7" style={{ color: '#C9A84C' }} />
                    </div>

                    {/* Title */}
                    <h3 className={cn(
                      'font-semibold text-base mb-3 leading-snug transition-colors',
                      isDark ? 'text-white group-hover:text-amber-400' : 'text-gray-900 group-hover:text-amber-700'
                    )}>
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className={cn('text-sm leading-relaxed mb-5 line-clamp-3', isDark ? 'text-gray-400' : 'text-gray-500')}>
                      {service.description.slice(0, 110)}…
                    </p>

                    {/* Price */}
                    <div className="text-sm font-semibold mb-5" style={{ color: '#C9A84C' }}>
                      From {service.startingPrice} {service.priceUnit}
                    </div>

                    {/* Learn more */}
                    <div className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: '#C9A84C' }}>
                      Learn More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link
            to="/services"
            className="btn-navy inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-white"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesOverview;
