import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

const TestimonialsSection: React.FC = () => {
  const { isDark } = useTheme();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className={cn('section-padding overflow-hidden', isDark ? 'bg-[#0A1628]' : 'bg-white')}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}>
          <div>
            <motion.span variants={fadeUp} className="section-label">Testimonials</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">
              What Our Clients Say
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle mt-3">
              Real reviews from real homeowners across Tamil Nadu
            </motion.p>
          </div>

          {/* Nav buttons */}
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <button onClick={scrollPrev}
              className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center border transition-all',
                isDark ? 'border-white/10 text-white hover:border-amber-400 hover:text-amber-400' : 'border-gray-200 text-gray-600 hover:border-amber-400 hover:text-amber-600'
              )}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={scrollNext}
              className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center border transition-all',
                isDark ? 'border-white/10 text-white hover:border-amber-400 hover:text-amber-400' : 'border-gray-200 text-gray-600 hover:border-amber-400 hover:text-amber-600'
              )}>
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>

        {/* Carousel */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}>
          <div ref={emblaRef} className="overflow-hidden -mx-3">
            <div className="flex">
              {TESTIMONIALS.map((testimonial, i) => (
              <div key={testimonial.id} className="flex-none w-full sm:w-1/2 lg:w-1/3 px-3">
                <motion.div
                  variants={fadeUp}
                  className={cn(
                    'card-premium p-8 h-full flex flex-col',
                    isDark && 'border-white/5'
                  )}>
                  {/* Quote icon */}
                  <Quote className="w-8 h-8 mb-6 opacity-20" style={{ color: '#C9A84C' }} />

                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-current" style={{ color: '#C9A84C' }} />
                    ))}
                  </div>

                  {/* Review */}
                  <p className={cn('text-sm leading-relaxed flex-1 mb-7', isDark ? 'text-gray-300' : 'text-gray-600')}>
                    "{testimonial.review.slice(0, 180)}{testimonial.review.length > 180 ? '...' : ''}"
                  </p>

                  {/* Project image + client info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover border-2 shrink-0"
                      style={{ borderColor: '#C9A84C' }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className={cn('font-semibold text-sm truncate', isDark ? 'text-white' : 'text-gray-900')}>
                        {testimonial.name}
                      </div>
                      <div className={cn('text-xs truncate', isDark ? 'text-gray-400' : 'text-gray-500')}>
                        {testimonial.projectType} · {testimonial.location}
                      </div>
                    </div>
                    <img
                      src={testimonial.projectImage}
                      alt="Project"
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

        {/* Overall rating */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-10 mt-16 p-8 rounded-2xl border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ borderColor: 'rgba(201,168,76,0.25)', background: isDark ? 'rgba(201,168,76,0.05)' : 'rgba(201,168,76,0.03)' }}>
          <div className="text-center">
            <div className="text-4xl font-bold font-serif" style={{ color: '#C9A84C' }}>4.9</div>
            <div className="flex items-center gap-0.5 justify-center mt-1">
              {[1,2,3,4,5].map(n => <Star key={n} className="w-4 h-4 fill-current" style={{ color: '#C9A84C' }} />)}
            </div>
            <div className={cn('text-xs mt-1', isDark ? 'text-gray-400' : 'text-gray-500')}>Overall Rating</div>
          </div>
          <div className={cn('h-px md:h-12 md:w-px w-full', isDark ? 'bg-white/10' : 'bg-gray-200')} />
          <div className="text-center">
            <div className="text-4xl font-bold font-serif" style={{ color: '#C9A84C' }}>500+</div>
            <div className={cn('text-xs mt-1', isDark ? 'text-gray-400' : 'text-gray-500')}>Happy Families</div>
          </div>
          <div className={cn('h-px md:h-12 md:w-px w-full', isDark ? 'bg-white/10' : 'bg-gray-200')} />
          <div className="text-center">
            <div className="text-4xl font-bold font-serif" style={{ color: '#C9A84C' }}>100%</div>
            <div className={cn('text-xs mt-1', isDark ? 'text-gray-400' : 'text-gray-500')}>Would Recommend</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
