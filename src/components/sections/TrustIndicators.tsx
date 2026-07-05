import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Clock, DollarSign, Users, ThumbsUp } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

const indicators = [
  {
    icon: Shield,
    title: 'Licensed Professionals',
    description: 'Fully licensed engineers and architects with 15+ years of field experience.',
    color: '#3B82F6',
    bg: 'rgba(59,130,246,0.1)',
  },
  {
    icon: Award,
    title: 'Premium Materials',
    description: 'Only ISI-certified, premium grade materials sourced from trusted manufacturers.',
    color: '#C9A84C',
    bg: 'rgba(201,168,76,0.1)',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: '95%+ on-time project completion backed by milestone-based scheduling.',
    color: '#10B981',
    bg: 'rgba(16,185,129,0.1)',
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'Detailed BOQ with itemized costs. No hidden charges. Fixed-price contracts available.',
    color: '#8B5CF6',
    bg: 'rgba(139,92,246,0.1)',
  },
  {
    icon: Users,
    title: 'Experienced Engineers',
    description: 'In-house team of civil, structural, and MEP engineers with proven expertise.',
    color: '#EF4444',
    bg: 'rgba(239,68,68,0.1)',
  },
  {
    icon: ThumbsUp,
    title: '100% Satisfaction',
    description: 'Every client receives dedicated support from design to handover and beyond.',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.1)',
  },
];

const TrustIndicators: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <section className={cn('section-padding', isDark ? 'bg-[#0f1f3d]' : 'bg-[#F8F9FA]')}>
      <div className="container-custom">

        {/* Header */}
        <motion.div
          className="section-header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span variants={fadeUp} className="section-label">Why Trust Us</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">
            Built on Trust, Delivered with Excellence
          </motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle mx-auto text-center">
            For over two decades, JK Builders has stood for quality craftsmanship, honest
            communication, and homes that exceed expectations.
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {indicators.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className={cn('card-premium group cursor-default', isDark && 'border-white/5')}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                style={{ background: item.bg }}
              >
                <item.icon className="w-7 h-7" style={{ color: item.color }} />
              </div>

              {/* Content */}
              <h3 className={cn('font-semibold text-lg mb-3', isDark ? 'text-white' : 'text-gray-900')}>
                {item.title}
              </h3>
              <p className={cn('text-sm leading-relaxed', isDark ? 'text-gray-400' : 'text-gray-500')}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustIndicators;
