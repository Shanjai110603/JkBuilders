import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Maximize2, Calendar, BadgeCheck } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

const FeaturedProjects: React.FC = () => {
  const { isDark } = useTheme();
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section className={cn('section-padding', isDark ? 'bg-[#0f1f3d]' : 'bg-[#F8F9FA]')}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}>
          <div>
            <motion.span variants={fadeUp} className="section-label">Portfolio</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">
              Our Featured Projects
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle mt-3">
              A selection of our finest residential and commercial constructions across Tamil Nadu.
            </motion.p>
          </div>
          <motion.div variants={fadeUp}>
            <Link to="/projects"
              className="btn-outline inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold whitespace-nowrap">
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}>
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              variants={fadeUp}
              className={cn(
                'group relative overflow-hidden rounded-2xl',
                i === 0 || i === 3 ? 'sm:col-span-2 lg:col-span-1' : '',
              )}>
              <Link to={`/projects/${project.slug}`} className="block">
                {/* Image */}
                <div className="relative overflow-hidden" style={{ aspectRatio: i === 0 ? '16/10' : '4/3' }}>
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.85) 0%, rgba(10,22,40,0.3) 40%, transparent 70%)' }} />

                  {/* Status Badge */}
                  <div className={cn(
                    'absolute top-4 left-4 text-xs px-3 py-1 rounded-full font-semibold',
                    project.status === 'Completed'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                  )}>
                    {project.status === 'Completed' ? '✓' : '◉'} {project.status}
                  </div>

                  {/* Luxury badge for villa */}
                  {project.type === 'Villa' && (
                    <div className="absolute top-4 right-4 text-xs px-2.5 py-1 rounded-full font-semibold text-white"
                      style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                      Luxury
                    </div>
                  )}

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center gap-1 text-white/60 text-xs mb-1.5">
                      <MapPin className="w-3 h-3" />
                      {project.location}
                    </div>
                    <h3 className="text-white font-bold text-lg leading-tight mb-2">{project.title}</h3>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-3 text-xs text-white/70">
                      <span className="flex items-center gap-1">
                        <Maximize2 className="w-3 h-3" />
                        {project.builtUpArea}
                      </span>
                      <span className="flex items-center gap-1">
                        <BadgeCheck className="w-3 h-3" />
                        {project.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {project.completionDate}
                      </span>
                    </div>

                    {/* View button - appears on hover */}
                    <div className="overflow-hidden h-0 group-hover:h-9 transition-all duration-300 mt-0 group-hover:mt-3">
                      <div className="btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold">
                        View Project <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}>
          {[
            { value: '250+', label: 'Total Projects' },
            { value: '₹120 Cr+', label: 'Total Value Built' },
            { value: '6', label: 'Cities Served' },
            { value: '20+', label: 'Years Experience' },
          ].map((stat, i) => (
            <div key={i} className={cn('text-center p-6 rounded-2xl border', isDark ? 'bg-[#1C2434] border-white/5' : 'bg-[#F8F9FA] border-gray-100')}>
              <div className="text-2xl font-bold font-serif" style={{ color: '#C9A84C' }}>{stat.value}</div>
              <div className={cn('text-xs mt-1', isDark ? 'text-gray-400' : 'text-gray-500')}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
