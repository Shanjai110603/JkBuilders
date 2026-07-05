import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Shield, Clock, TrendingUp, Users, Heart, Lock, BadgeCheck, Star } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

const reasons = [
  {
    icon: Shield,
    title: 'Premium Materials',
    desc: 'ISI-certified steel, M25+ RMC concrete, and trusted brand materials on every project without compromise.',
    color: '#3B82F6',
  },
  {
    icon: Users,
    title: 'Experienced Team',
    desc: '45+ in-house engineers, architects, and skilled tradespeople with deep domain expertise on every build.',
    color: '#C9A84C',
  },
  {
    icon: Zap,
    title: 'Latest Technology',
    desc: 'AutoCAD, Revit 3D modeling, and RCC design software for precision engineering and beautiful results.',
    color: '#10B981',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: 'Milestone-based scheduling with a 95%+ on-time delivery track record consistently since 2004.',
    color: '#8B5CF6',
  },
  {
    icon: TrendingUp,
    title: 'Transparent Pricing',
    desc: 'Detailed BOQ with zero hidden charges. Fixed-price contracts available for all turnkey projects.',
    color: '#EF4444',
  },
  {
    icon: Heart,
    title: 'Customer First',
    desc: 'Dedicated project manager for every client. Regular updates, weekly reports, and open communication.',
    color: '#F59E0B',
  },
  {
    icon: Check,
    title: 'Quality Control',
    desc: 'Phase-wise quality inspections with documented checklists and independent test reports at every stage.',
    color: '#06B6D4',
  },
  {
    icon: Lock,
    title: 'Safety Standards',
    desc: 'Strict site safety protocols protecting workers and maintaining zero accident record on all projects.',
    color: '#D946EF',
  },
  {
    icon: BadgeCheck,
    title: '1-Year Warranty',
    desc: 'Structural warranty on every completed project with dedicated post-handover support team.',
    color: '#84CC16',
  },
  {
    icon: Star,
    title: 'Affordable Excellence',
    desc: 'World-class quality at fair, competitive pricing. No unnecessary markup. Value for every rupee spent.',
    color: '#F97316',
  },
];

const WhyChooseUs: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-white')}>
      <div className="container-custom">

        {/* Header */}
        <motion.div
          className="section-header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span variants={fadeUp} className="section-label">Our Edge</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">
            Why Choose JK Builders?
          </motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Ten compelling reasons why 500+ families and businesses across Tamil Nadu
            chose JK Builders for their most important investment.
          </motion.p>
        </motion.div>

        {/* Grid — balanced column distribution to prevent cramped layout */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {reasons.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.22 }}
              className={cn(
                'group p-7 rounded-2xl border transition-all',
                isDark
                  ? 'bg-[#1C2434] border-white/5 hover:border-amber-400/30'
                  : 'bg-white border-gray-100 hover:border-amber-200 hover:shadow-xl'
              )}
            >
              {/* Icon */}
              <div
                className="w-13 h-13 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                style={{ background: `${item.color}18`, width: '52px', height: '52px', minWidth: '52px' }}
              >
                <item.icon className="w-6 h-6" style={{ color: item.color }} />
              </div>

              {/* Title */}
              <h3 className={cn('font-semibold text-sm mb-2.5 leading-snug', isDark ? 'text-white' : 'text-gray-900')}>
                {item.title}
              </h3>

              {/* Desc */}
              <p className={cn('text-xs leading-relaxed', isDark ? 'text-gray-400' : 'text-gray-500')}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
