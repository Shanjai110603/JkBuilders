import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, User, Tag } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/utils';

const LatestBlog: React.FC = () => {
  const { isDark } = useTheme();
  const latest = BLOG_POSTS.slice(0, 3);

  return (
    <section className={cn('section-padding', isDark ? 'bg-[#0f1f3d]' : 'bg-[#F8F9FA]')}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}>
          <div>
            <motion.span variants={fadeUp} className="section-label">Construction Insights</motion.span>
            <motion.h2 variants={fadeUp} className="section-title">
              Latest from Our Blog
            </motion.h2>
            <motion.p variants={fadeUp} className="section-subtitle mt-3">
              Expert advice on construction, design, budgeting, and Vasthu from our experienced team.
            </motion.p>
          </div>
          <motion.div variants={fadeUp}>
            <Link to="/blog"
              className="btn-outline inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold whitespace-nowrap">
              All Articles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Blog Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}>
          {latest.map((post, i) => (
            <motion.article key={post.id} variants={fadeUp}>
              <Link to={`/blog/${post.slug}`}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className={cn('card-premium overflow-hidden group', isDark && 'border-white/5')}>
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <span className="text-xs px-3 py-1 rounded-full font-semibold text-white"
                        style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7820)' }}>
                        {post.category}
                      </span>
                    </div>
                    {post.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="text-xs px-2 py-1 rounded-full font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs mb-4" style={{ color: '#C9A84C' }}>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className={cn(
                      'font-semibold text-base leading-snug mb-4 line-clamp-2 transition-colors',
                      isDark ? 'text-white group-hover:text-amber-400' : 'text-gray-900 group-hover:text-amber-600'
                    )}>
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className={cn('text-sm leading-relaxed mb-5 line-clamp-2', isDark ? 'text-gray-400' : 'text-gray-500')}>
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className={cn(
                          'text-xs px-2 py-0.5 rounded-full',
                          isDark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'
                        )}>
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Read More */}
                    <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: '#C9A84C' }}>
                      Read Article
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LatestBlog;
