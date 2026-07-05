import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

const steps = [
  { num: '01', title: 'Free Consultation', desc: 'We understand your vision, requirements, plot details, and budget to create the right plan.', duration: '1–2 days' },
  { num: '02', title: 'Site Visit & Analysis', desc: 'Our engineers visit the site for soil test, orientation analysis, and feasibility study.', duration: '1–3 days' },
  { num: '03', title: 'Design & Planning', desc: '2D/3D architectural drawings, elevations, and Vasthu-compliant floor plans created.', duration: '7–21 days' },
  { num: '04', title: 'Quotation & Agreement', desc: 'Detailed BOQ, fixed-price quotation, and legally binding agreement finalized.', duration: '3–7 days' },
  { num: '05', title: 'Building Approval', desc: 'Complete documentation and submission to the relevant local authority for permit.', duration: '30–90 days' },
  { num: '06', title: 'Foundation & Structure', desc: 'Excavation, soil preparation, foundation, columns, beams, and slab work executed.', duration: '2–4 months' },
];

const ProcessPreview: React.FC = () => {
  const { isDark } = useTheme();
  const [openStep, setOpenStep] = useState<number | null>(null);

  return (
    <section className={cn('section-padding', isDark ? 'bg-[#0A1628]' : 'bg-white')}>
      <div className="container-custom">

        {/* Header */}
        <motion.div
          className="section-header"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span variants={fadeUp} className="section-label">How We Work</motion.span>
          <motion.h2 variants={fadeUp} className="section-title">
            Our Construction Process
          </motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            A systematic, transparent process designed to deliver your dream home
            with zero stress and maximum quality.
          </motion.p>
        </motion.div>

        {/* Steps — clean 2-column grid on desktop */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              variants={fadeUp}
              className={cn(
                'group rounded-2xl border transition-all cursor-pointer overflow-hidden',
                isDark
                  ? openStep === i
                    ? 'bg-[#1C2434] border-amber-400/40'
                    : 'bg-[#1C2434] border-white/5 hover:border-amber-400/20'
                  : openStep === i
                    ? 'bg-white border-amber-300/60 shadow-lg'
                    : 'bg-white border-gray-100 hover:border-amber-200 hover:shadow-md'
              )}
              onClick={() => setOpenStep(openStep === i ? null : i)}
            >
              <div className="p-6">
                {/* Top row: number badge + title + duration */}
                <div className="flex items-start gap-4">
                  {/* Step Number Badge */}
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white text-sm shrink-0 shadow-md"
                    style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}
                  >
                    {step.num}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <h3 className={cn('font-bold text-base leading-tight', isDark ? 'text-white' : 'text-gray-900')}>
                        {step.title}
                      </h3>
                      <motion.div
                        animate={{ rotate: openStep === i ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="shrink-0"
                      >
                        <ChevronDown className="w-4 h-4" style={{ color: '#C9A84C' }} />
                      </motion.div>
                    </div>
                    <span
                      className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(201,168,76,0.12)', color: '#C9A84C' }}
                    >
                      ⏱ {step.duration}
                    </span>
                  </div>
                </div>

                {/* Expandable description */}
                <AnimatePresence>
                  {openStep === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className={cn(
                        'text-sm leading-relaxed mt-4 pt-4 border-t',
                        isDark ? 'text-gray-300 border-white/10' : 'text-gray-600 border-gray-100'
                      )}>
                        {step.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className={cn('text-sm mb-6', isDark ? 'text-gray-400' : 'text-gray-500')}>
            Showing 6 of 15 steps. See the complete end-to-end process.
          </p>
          <Link
            to="/process"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold"
          >
            See Full 15-Step Process
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessPreview;
